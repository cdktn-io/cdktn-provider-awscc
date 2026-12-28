# `dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment` Submodule <a name="`dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment` Submodule" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment <a name="DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/networkmanager_sse_connect_transit_gateway_attachment | awscc_networkmanager_sse_connect_transit_gateway_attachment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment(Construct Scope, string Id, DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig">DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig">DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/networkmanager_sse_connect_transit_gateway_attachment#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId">OwnerAccountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId">SseConnectId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn">SseConnectTransitGatewayAttachmentArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId">SseConnectTransitGatewayAttachmentId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.state">State</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList">DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn">TransitGatewayArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId">TransitGatewayAttachmentId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.idInput">IdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.id">Id</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `OwnerAccountId`<sup>Required</sup> <a name="OwnerAccountId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId"></a>

```csharp
public string OwnerAccountId { get; }
```

- *Type:* string

---

##### `SseConnectId`<sup>Required</sup> <a name="SseConnectId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId"></a>

```csharp
public string SseConnectId { get; }
```

- *Type:* string

---

##### `SseConnectTransitGatewayAttachmentArn`<sup>Required</sup> <a name="SseConnectTransitGatewayAttachmentArn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn"></a>

```csharp
public string SseConnectTransitGatewayAttachmentArn { get; }
```

- *Type:* string

---

##### `SseConnectTransitGatewayAttachmentId`<sup>Required</sup> <a name="SseConnectTransitGatewayAttachmentId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId"></a>

```csharp
public string SseConnectTransitGatewayAttachmentId { get; }
```

- *Type:* string

---

##### `State`<sup>Required</sup> <a name="State" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.state"></a>

```csharp
public string State { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.tags"></a>

```csharp
public DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList">DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a>

---

##### `TransitGatewayArn`<sup>Required</sup> <a name="TransitGatewayArn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn"></a>

```csharp
public string TransitGatewayArn { get; }
```

- *Type:* string

---

##### `TransitGatewayAttachmentId`<sup>Required</sup> <a name="TransitGatewayAttachmentId" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId"></a>

```csharp
public string TransitGatewayAttachmentId { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.idInput"></a>

```csharp
public string IdInput { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig <a name="DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig {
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.id">Id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.id"></a>

```csharp
public string Id { get; set; }
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/networkmanager_sse_connect_transit_gateway_attachment#id | DataAwsccNetworkmanagerSseConnectTransitGatewayAttachment#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags <a name="DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags {

};
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList <a name="DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get"></a>

```csharp
private DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference <a name="DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags">DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue"></a>

```csharp
public DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccNetworkmanagerSseConnectTransitGatewayAttachment.DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags">DataAwsccNetworkmanagerSseConnectTransitGatewayAttachmentTags</a>

---



