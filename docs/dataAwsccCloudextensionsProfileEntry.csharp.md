# `dataAwsccCloudextensionsProfileEntry` Submodule <a name="`dataAwsccCloudextensionsProfileEntry` Submodule" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccCloudextensionsProfileEntry <a name="DataAwsccCloudextensionsProfileEntry" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile_entry | awscc_cloudextensions_profile_entry}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntry(Construct Scope, string Id, DataAwsccCloudextensionsProfileEntryConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig">DataAwsccCloudextensionsProfileEntryConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig">DataAwsccCloudextensionsProfileEntryConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccCloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccCloudextensionsProfileEntry.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccCloudextensionsProfileEntry.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccCloudextensionsProfileEntry.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccCloudextensionsProfileEntry.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataAwsccCloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccCloudextensionsProfileEntry to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccCloudextensionsProfileEntry that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile_entry#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccCloudextensionsProfileEntry to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.approve">Approve</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.approved">Approved</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap">DataAwsccCloudextensionsProfileEntryApprovedMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.description">Description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.effectiveSettings">EffectiveSettings</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.executionRole">ExecutionRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.extensionDisplayName">ExtensionDisplayName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.extensionId">ExtensionId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.inherited">Inherited</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference">DataAwsccCloudextensionsProfileEntryInheritedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.interfaces">Interfaces</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList">DataAwsccCloudextensionsProfileEntryInterfacesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.latestVersion">LatestVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileEntryId">ProfileEntryId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileId">ProfileId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileName">ProfileName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.resolvedVersion">ResolvedVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.settings">Settings</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList">DataAwsccCloudextensionsProfileEntryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.versionPolicy">VersionPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference">DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.idInput">IdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.id">Id</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Approve`<sup>Required</sup> <a name="Approve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.approve"></a>

```csharp
public string[] Approve { get; }
```

- *Type:* string[]

---

##### `Approved`<sup>Required</sup> <a name="Approved" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.approved"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryApprovedMap Approved { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap">DataAwsccCloudextensionsProfileEntryApprovedMap</a>

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.description"></a>

```csharp
public string Description { get; }
```

- *Type:* string

---

##### `EffectiveSettings`<sup>Required</sup> <a name="EffectiveSettings" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.effectiveSettings"></a>

```csharp
public string EffectiveSettings { get; }
```

- *Type:* string

---

##### `ExecutionRole`<sup>Required</sup> <a name="ExecutionRole" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.executionRole"></a>

```csharp
public string ExecutionRole { get; }
```

- *Type:* string

---

##### `ExtensionDisplayName`<sup>Required</sup> <a name="ExtensionDisplayName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.extensionDisplayName"></a>

```csharp
public string ExtensionDisplayName { get; }
```

- *Type:* string

---

##### `ExtensionId`<sup>Required</sup> <a name="ExtensionId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.extensionId"></a>

```csharp
public string ExtensionId { get; }
```

- *Type:* string

---

##### `Inherited`<sup>Required</sup> <a name="Inherited" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.inherited"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInheritedOutputReference Inherited { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference">DataAwsccCloudextensionsProfileEntryInheritedOutputReference</a>

---

##### `Interfaces`<sup>Required</sup> <a name="Interfaces" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.interfaces"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfacesList Interfaces { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList">DataAwsccCloudextensionsProfileEntryInterfacesList</a>

---

##### `LatestVersion`<sup>Required</sup> <a name="LatestVersion" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.latestVersion"></a>

```csharp
public string LatestVersion { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `ProfileEntryId`<sup>Required</sup> <a name="ProfileEntryId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileEntryId"></a>

```csharp
public string ProfileEntryId { get; }
```

- *Type:* string

---

##### `ProfileId`<sup>Required</sup> <a name="ProfileId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileId"></a>

```csharp
public string ProfileId { get; }
```

- *Type:* string

---

##### `ProfileName`<sup>Required</sup> <a name="ProfileName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileName"></a>

```csharp
public string ProfileName { get; }
```

- *Type:* string

---

##### `ResolvedVersion`<sup>Required</sup> <a name="ResolvedVersion" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.resolvedVersion"></a>

```csharp
public string ResolvedVersion { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.settings"></a>

```csharp
public string Settings { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.tags"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList">DataAwsccCloudextensionsProfileEntryTagsList</a>

---

##### `VersionPolicy`<sup>Required</sup> <a name="VersionPolicy" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.versionPolicy"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference VersionPolicy { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference">DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference</a>

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.idInput"></a>

```csharp
public string IdInput { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccCloudextensionsProfileEntryApproved <a name="DataAwsccCloudextensionsProfileEntryApproved" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApproved"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApproved.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryApproved {

};
```


### DataAwsccCloudextensionsProfileEntryApprovedAws <a name="DataAwsccCloudextensionsProfileEntryApprovedAws" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAws"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAws.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryApprovedAws {

};
```


### DataAwsccCloudextensionsProfileEntryApprovedExec <a name="DataAwsccCloudextensionsProfileEntryApprovedExec" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExec"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExec.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryApprovedExec {

};
```


### DataAwsccCloudextensionsProfileEntryApprovedFilesystem <a name="DataAwsccCloudextensionsProfileEntryApprovedFilesystem" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystem"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystem.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryApprovedFilesystem {

};
```


### DataAwsccCloudextensionsProfileEntryConfig <a name="DataAwsccCloudextensionsProfileEntryConfig" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryConfig {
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.id">Id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.id"></a>

```csharp
public string Id { get; set; }
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile_entry#id | DataAwsccCloudextensionsProfileEntry#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccCloudextensionsProfileEntryInherited <a name="DataAwsccCloudextensionsProfileEntryInherited" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInherited"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInherited.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInherited {

};
```


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults {

};
```


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp {

};
```


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication {

};
```


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey {

};
```


### DataAwsccCloudextensionsProfileEntryInterfaces <a name="DataAwsccCloudextensionsProfileEntryInterfaces" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfaces"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfaces.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfaces {

};
```


### DataAwsccCloudextensionsProfileEntryInterfacesHttp <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttp" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttp.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesHttp {

};
```


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication {

};
```


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey {

};
```


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey {

};
```


### DataAwsccCloudextensionsProfileEntryTags <a name="DataAwsccCloudextensionsProfileEntryTags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryTags {

};
```


### DataAwsccCloudextensionsProfileEntryVersionPolicy <a name="DataAwsccCloudextensionsProfileEntryVersionPolicy" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicy.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryVersionPolicy {

};
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference <a name="DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.services">Services</a></code> | <code>Io.Cdktn.StringListMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAws">DataAwsccCloudextensionsProfileEntryApprovedAws</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Services`<sup>Required</sup> <a name="Services" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.services"></a>

```csharp
public StringListMap Services { get; }
```

- *Type:* Io.Cdktn.StringListMap

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryApprovedAws InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAws">DataAwsccCloudextensionsProfileEntryApprovedAws</a>

---


### DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference <a name="DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.args">Args</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.command">Command</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds">TimeoutInSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExec">DataAwsccCloudextensionsProfileEntryApprovedExec</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Args`<sup>Required</sup> <a name="Args" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.args"></a>

```csharp
public string[] Args { get; }
```

- *Type:* string[]

---

##### `Command`<sup>Required</sup> <a name="Command" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.command"></a>

```csharp
public string Command { get; }
```

- *Type:* string

---

##### `TimeoutInSeconds`<sup>Required</sup> <a name="TimeoutInSeconds" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds"></a>

```csharp
public double TimeoutInSeconds { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryApprovedExec InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExec">DataAwsccCloudextensionsProfileEntryApprovedExec</a>

---


### DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference <a name="DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode">AccessMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode">CreateMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory">Directory</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths">Paths</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystem">DataAwsccCloudextensionsProfileEntryApprovedFilesystem</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AccessMode`<sup>Required</sup> <a name="AccessMode" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode"></a>

```csharp
public string AccessMode { get; }
```

- *Type:* string

---

##### `CreateMode`<sup>Required</sup> <a name="CreateMode" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode"></a>

```csharp
public string CreateMode { get; }
```

- *Type:* string

---

##### `Directory`<sup>Required</sup> <a name="Directory" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory"></a>

```csharp
public string Directory { get; }
```

- *Type:* string

---

##### `Paths`<sup>Required</sup> <a name="Paths" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths"></a>

```csharp
public string[] Paths { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryApprovedFilesystem InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystem">DataAwsccCloudextensionsProfileEntryApprovedFilesystem</a>

---


### DataAwsccCloudextensionsProfileEntryApprovedMap <a name="DataAwsccCloudextensionsProfileEntryApprovedMap" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryApprovedMap(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.get">Get</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.get"></a>

```csharp
private DataAwsccCloudextensionsProfileEntryApprovedOutputReference Get(string Key)
```

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.get.parameter.key"></a>

- *Type:* string

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsccCloudextensionsProfileEntryApprovedOutputReference <a name="DataAwsccCloudextensionsProfileEntryApprovedOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryApprovedOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, string ComplexObjectKey);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey">ComplexObjectKey</a></code> | <code>string</code> | the key of this item in the map. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectKey`<sup>Required</sup> <a name="ComplexObjectKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* string

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.aws">Aws</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference">DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.exec">Exec</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference">DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.filesystem">Filesystem</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference">DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApproved">DataAwsccCloudextensionsProfileEntryApproved</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Aws`<sup>Required</sup> <a name="Aws" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.aws"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference Aws { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference">DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference</a>

---

##### `Exec`<sup>Required</sup> <a name="Exec" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.exec"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference Exec { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference">DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference</a>

---

##### `Filesystem`<sup>Required</sup> <a name="Filesystem" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.filesystem"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference Filesystem { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference">DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryApproved InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApproved">DataAwsccCloudextensionsProfileEntryApproved</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">AccessKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AccessKeyId`<sup>Required</sup> <a name="AccessKeyId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```csharp
public string AccessKeyId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">ExtensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none">None</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">RuntimeCredentials</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExtensionKey`<sup>Required</sup> <a name="ExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference ExtensionKey { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `None`<sup>Required</sup> <a name="None" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```csharp
public IResolvable None { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `RuntimeCredentials`<sup>Required</sup> <a name="RuntimeCredentials" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```csharp
public string RuntimeCredentials { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http">Http</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Http`<sup>Required</sup> <a name="Http" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference Http { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInheritedOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.executionRole">ExecutionRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults">InterfaceDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInherited">DataAwsccCloudextensionsProfileEntryInherited</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExecutionRole`<sup>Required</sup> <a name="ExecutionRole" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.executionRole"></a>

```csharp
public string ExecutionRole { get; }
```

- *Type:* string

---

##### `InterfaceDefaults`<sup>Required</sup> <a name="InterfaceDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference InterfaceDefaults { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInherited InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInherited">DataAwsccCloudextensionsProfileEntryInherited</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">AccessKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey">SecretKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AccessKeyId`<sup>Required</sup> <a name="AccessKeyId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```csharp
public string AccessKeyId { get; }
```

- *Type:* string

---

##### `SecretKey`<sup>Required</sup> <a name="SecretKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference SecretKey { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">Literal</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">Reference</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Literal`<sup>Required</sup> <a name="Literal" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```csharp
public string Literal { get; }
```

- *Type:* string

---

##### `Reference`<sup>Required</sup> <a name="Reference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```csharp
public string Reference { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey">ExtensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none">None</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials">RuntimeCredentials</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExtensionKey`<sup>Required</sup> <a name="ExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference ExtensionKey { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `None`<sup>Required</sup> <a name="None" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none"></a>

```csharp
public IResolvable None { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `RuntimeCredentials`<sup>Required</sup> <a name="RuntimeCredentials" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```csharp
public string RuntimeCredentials { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath">BasePath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttp">DataAwsccCloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a>

---

##### `BasePath`<sup>Required</sup> <a name="BasePath" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath"></a>

```csharp
public string BasePath { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfacesHttp InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttp">DataAwsccCloudextensionsProfileEntryInterfacesHttp</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesList <a name="DataAwsccCloudextensionsProfileEntryInterfacesList" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.get"></a>

```csharp
private DataAwsccCloudextensionsProfileEntryInterfacesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsccCloudextensionsProfileEntryInterfacesOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryInterfacesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.http">Http</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId">InterfaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfaces">DataAwsccCloudextensionsProfileEntryInterfaces</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Http`<sup>Required</sup> <a name="Http" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.http"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference Http { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference</a>

---

##### `InterfaceId`<sup>Required</sup> <a name="InterfaceId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId"></a>

```csharp
public string InterfaceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryInterfaces InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfaces">DataAwsccCloudextensionsProfileEntryInterfaces</a>

---


### DataAwsccCloudextensionsProfileEntryTagsList <a name="DataAwsccCloudextensionsProfileEntryTagsList" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.get"></a>

```csharp
private DataAwsccCloudextensionsProfileEntryTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsccCloudextensionsProfileEntryTagsOutputReference <a name="DataAwsccCloudextensionsProfileEntryTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTags">DataAwsccCloudextensionsProfileEntryTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryTags InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTags">DataAwsccCloudextensionsProfileEntryTags</a>

---


### DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference <a name="DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy">UpdateStrategy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector">VersionSelector</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicy">DataAwsccCloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `UpdateStrategy`<sup>Required</sup> <a name="UpdateStrategy" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy"></a>

```csharp
public string UpdateStrategy { get; }
```

- *Type:* string

---

##### `VersionSelector`<sup>Required</sup> <a name="VersionSelector" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector"></a>

```csharp
public string VersionSelector { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue"></a>

```csharp
public DataAwsccCloudextensionsProfileEntryVersionPolicy InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicy">DataAwsccCloudextensionsProfileEntryVersionPolicy</a>

---



