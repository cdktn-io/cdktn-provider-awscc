# `elasticloadbalancingproxyProxy` Submodule <a name="`elasticloadbalancingproxyProxy` Submodule" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ElasticloadbalancingproxyProxy <a name="ElasticloadbalancingproxyProxy" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy awscc_elasticloadbalancingproxy_proxy}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxy(Construct Scope, string Id, ElasticloadbalancingproxyProxyConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig">ElasticloadbalancingproxyProxyConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig">ElasticloadbalancingproxyProxyConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putAttributes">PutAttributes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationArchive">PutConfigurationArchive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationFile">PutConfigurationFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration">PutIpAddressingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetAttributes">ResetAttributes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationArchive">ResetConfigurationArchive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationFile">ResetConfigurationFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetCustomerKmsKeyArn">ResetCustomerKmsKeyArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAttributes` <a name="PutAttributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putAttributes"></a>

```csharp
private void PutAttributes(IResolvable|ElasticloadbalancingproxyProxyAttributes[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putAttributes.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>[]

---

##### `PutConfigurationArchive` <a name="PutConfigurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationArchive"></a>

```csharp
private void PutConfigurationArchive(ElasticloadbalancingproxyProxyConfigurationArchive Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationArchive.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

---

##### `PutConfigurationFile` <a name="PutConfigurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationFile"></a>

```csharp
private void PutConfigurationFile(ElasticloadbalancingproxyProxyConfigurationFile Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationFile.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

---

##### `PutIpAddressingConfiguration` <a name="PutIpAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration"></a>

```csharp
private void PutIpAddressingConfiguration(ElasticloadbalancingproxyProxyIpAddressingConfiguration Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putTags"></a>

```csharp
private void PutTags(IResolvable|ElasticloadbalancingproxyProxyTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>[]

---

##### `ResetAttributes` <a name="ResetAttributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetAttributes"></a>

```csharp
private void ResetAttributes()
```

##### `ResetConfigurationArchive` <a name="ResetConfigurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationArchive"></a>

```csharp
private void ResetConfigurationArchive()
```

##### `ResetConfigurationFile` <a name="ResetConfigurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationFile"></a>

```csharp
private void ResetConfigurationFile()
```

##### `ResetCustomerKmsKeyArn` <a name="ResetCustomerKmsKeyArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetCustomerKmsKeyArn"></a>

```csharp
private void ResetCustomerKmsKeyArn()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetTags"></a>

```csharp
private void ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a ElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

ElasticloadbalancingproxyProxy.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

ElasticloadbalancingproxyProxy.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

ElasticloadbalancingproxyProxy.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

ElasticloadbalancingproxyProxy.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a ElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the ElasticloadbalancingproxyProxy to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing ElasticloadbalancingproxyProxy that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#import import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the ElasticloadbalancingproxyProxy to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributes">Attributes</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList">ElasticloadbalancingproxyProxyAttributesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.availabilityZones">AvailabilityZones</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList">ElasticloadbalancingproxyProxyAvailabilityZonesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchive">ConfigurationArchive</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFile">ConfigurationFile</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference">ElasticloadbalancingproxyProxyConfigurationFileOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationMetadata">ConfigurationMetadata</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dnsName">DnsName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfiguration">IpAddressingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList">ElasticloadbalancingproxyProxyTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.vpcId">VpcId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributesInput">AttributesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchiveInput">ConfigurationArchiveInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFileInput">ConfigurationFileInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArnInput">CustomerKmsKeyArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfigurationInput">IpAddressingConfigurationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersionInput">ProxyVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroupsInput">SecurityGroupsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnetsInput">SubnetsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.typeInput">TypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArn">CustomerKmsKeyArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersion">ProxyVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroups">SecurityGroups</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnets">Subnets</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.type">Type</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `Attributes`<sup>Required</sup> <a name="Attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributes"></a>

```csharp
public ElasticloadbalancingproxyProxyAttributesList Attributes { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList">ElasticloadbalancingproxyProxyAttributesList</a>

---

##### `AvailabilityZones`<sup>Required</sup> <a name="AvailabilityZones" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.availabilityZones"></a>

```csharp
public ElasticloadbalancingproxyProxyAvailabilityZonesList AvailabilityZones { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList">ElasticloadbalancingproxyProxyAvailabilityZonesList</a>

---

##### `ConfigurationArchive`<sup>Required</sup> <a name="ConfigurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchive"></a>

```csharp
public ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference ConfigurationArchive { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a>

---

##### `ConfigurationFile`<sup>Required</sup> <a name="ConfigurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFile"></a>

```csharp
public ElasticloadbalancingproxyProxyConfigurationFileOutputReference ConfigurationFile { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference">ElasticloadbalancingproxyProxyConfigurationFileOutputReference</a>

---

##### `ConfigurationMetadata`<sup>Required</sup> <a name="ConfigurationMetadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationMetadata"></a>

```csharp
public ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference ConfigurationMetadata { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `DnsName`<sup>Required</sup> <a name="DnsName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dnsName"></a>

```csharp
public string DnsName { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `IpAddressingConfiguration`<sup>Required</sup> <a name="IpAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfiguration"></a>

```csharp
public ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference IpAddressingConfiguration { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a>

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tags"></a>

```csharp
public ElasticloadbalancingproxyProxyTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList">ElasticloadbalancingproxyProxyTagsList</a>

---

##### `VpcId`<sup>Required</sup> <a name="VpcId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.vpcId"></a>

```csharp
public string VpcId { get; }
```

- *Type:* string

---

##### `AttributesInput`<sup>Optional</sup> <a name="AttributesInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributesInput"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyAttributes[] AttributesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>[]

---

##### `ConfigurationArchiveInput`<sup>Optional</sup> <a name="ConfigurationArchiveInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchiveInput"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyConfigurationArchive ConfigurationArchiveInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

---

##### `ConfigurationFileInput`<sup>Optional</sup> <a name="ConfigurationFileInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFileInput"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyConfigurationFile ConfigurationFileInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

---

##### `CustomerKmsKeyArnInput`<sup>Optional</sup> <a name="CustomerKmsKeyArnInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArnInput"></a>

```csharp
public string CustomerKmsKeyArnInput { get; }
```

- *Type:* string

---

##### `IpAddressingConfigurationInput`<sup>Optional</sup> <a name="IpAddressingConfigurationInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfigurationInput"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyIpAddressingConfiguration IpAddressingConfigurationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ProxyVersionInput`<sup>Optional</sup> <a name="ProxyVersionInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersionInput"></a>

```csharp
public string ProxyVersionInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `SecurityGroupsInput`<sup>Optional</sup> <a name="SecurityGroupsInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroupsInput"></a>

```csharp
public string[] SecurityGroupsInput { get; }
```

- *Type:* string[]

---

##### `SubnetsInput`<sup>Optional</sup> <a name="SubnetsInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnetsInput"></a>

```csharp
public string[] SubnetsInput { get; }
```

- *Type:* string[]

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tagsInput"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyTags[] TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>[]

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.typeInput"></a>

```csharp
public string TypeInput { get; }
```

- *Type:* string

---

##### `CustomerKmsKeyArn`<sup>Required</sup> <a name="CustomerKmsKeyArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArn"></a>

```csharp
public string CustomerKmsKeyArn { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `ProxyVersion`<sup>Required</sup> <a name="ProxyVersion" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersion"></a>

```csharp
public string ProxyVersion { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `SecurityGroups`<sup>Required</sup> <a name="SecurityGroups" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroups"></a>

```csharp
public string[] SecurityGroups { get; }
```

- *Type:* string[]

---

##### `Subnets`<sup>Required</sup> <a name="Subnets" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnets"></a>

```csharp
public string[] Subnets { get; }
```

- *Type:* string[]

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### ElasticloadbalancingproxyProxyAttributes <a name="ElasticloadbalancingproxyProxyAttributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyAttributes {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.key">Key</a></code> | <code>string</code> | The name of the attribute. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.value">Value</a></code> | <code>string</code> | The value of the attribute. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The name of the attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#key ElasticloadbalancingproxyProxy#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The value of the attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#value ElasticloadbalancingproxyProxy#value}

---

### ElasticloadbalancingproxyProxyAvailabilityZones <a name="ElasticloadbalancingproxyProxyAvailabilityZones" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyAvailabilityZones {

};
```


### ElasticloadbalancingproxyProxyConfig <a name="ElasticloadbalancingproxyProxyConfig" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    ElasticloadbalancingproxyProxyIpAddressingConfiguration IpAddressingConfiguration,
    string Name,
    string ProxyVersion,
    string RoleArn,
    string[] SecurityGroups,
    string[] Subnets,
    string Type,
    IResolvable|ElasticloadbalancingproxyProxyAttributes[] Attributes = null,
    ElasticloadbalancingproxyProxyConfigurationArchive ConfigurationArchive = null,
    ElasticloadbalancingproxyProxyConfigurationFile ConfigurationFile = null,
    string CustomerKmsKeyArn = null,
    IResolvable|ElasticloadbalancingproxyProxyTags[] Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.ipAddressingConfiguration">IpAddressingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.name">Name</a></code> | <code>string</code> | The name of the proxy. The name must be unique within your account for the Region. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.proxyVersion">ProxyVersion</a></code> | <code>string</code> | The version of the proxy software to run. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.roleArn">RoleArn</a></code> | <code>string</code> | The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.securityGroups">SecurityGroups</a></code> | <code>string[]</code> | The IDs of the security groups associated with the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.subnets">Subnets</a></code> | <code>string[]</code> | The IDs of the subnets the proxy is deployed into. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.type">Type</a></code> | <code>string</code> | The type of the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.attributes">Attributes</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>[]</code> | The configurable attributes of the proxy, as a list of key-value pairs. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationArchive">ConfigurationArchive</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationFile">ConfigurationFile</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | The configuration file for the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.customerKmsKeyArn">CustomerKmsKeyArn</a></code> | <code>string</code> | The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.tags">Tags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>[]</code> | The tags assigned to the proxy. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `IpAddressingConfiguration`<sup>Required</sup> <a name="IpAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.ipAddressingConfiguration"></a>

```csharp
public ElasticloadbalancingproxyProxyIpAddressingConfiguration IpAddressingConfiguration { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ip_addressing_configuration ElasticloadbalancingproxyProxy#ip_addressing_configuration}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the proxy. The name must be unique within your account for the Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#name ElasticloadbalancingproxyProxy#name}

---

##### `ProxyVersion`<sup>Required</sup> <a name="ProxyVersion" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.proxyVersion"></a>

```csharp
public string ProxyVersion { get; set; }
```

- *Type:* string

The version of the proxy software to run.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#proxy_version ElasticloadbalancingproxyProxy#proxy_version}

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services.

The role's trust policy must allow the ELB for Envoy service to assume the role.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#role_arn ElasticloadbalancingproxyProxy#role_arn}

---

##### `SecurityGroups`<sup>Required</sup> <a name="SecurityGroups" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.securityGroups"></a>

```csharp
public string[] SecurityGroups { get; set; }
```

- *Type:* string[]

The IDs of the security groups associated with the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#security_groups ElasticloadbalancingproxyProxy#security_groups}

---

##### `Subnets`<sup>Required</sup> <a name="Subnets" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.subnets"></a>

```csharp
public string[] Subnets { get; set; }
```

- *Type:* string[]

The IDs of the subnets the proxy is deployed into.

All subnets must belong to the same VPC and must be in distinct Availability Zones.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#subnets ElasticloadbalancingproxyProxy#subnets}

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

The type of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#type ElasticloadbalancingproxyProxy#type}

---

##### `Attributes`<sup>Optional</sup> <a name="Attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.attributes"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyAttributes[] Attributes { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>[]

The configurable attributes of the proxy, as a list of key-value pairs.

Attributes you omit are set to their service-assigned defaults, and removing one from your template resets it to its default. Some attributes can be set only at creation; changing one afterward fails and leaves the proxy unchanged. The AWS WAF setup is one such create-time choice: no web ACL is attached unless you set waf.web_acl_arn at creation to a web ACL you own.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#attributes ElasticloadbalancingproxyProxy#attributes}

---

##### `ConfigurationArchive`<sup>Optional</sup> <a name="ConfigurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationArchive"></a>

```csharp
public ElasticloadbalancingproxyProxyConfigurationArchive ConfigurationArchive { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_archive ElasticloadbalancingproxyProxy#configuration_archive}

---

##### `ConfigurationFile`<sup>Optional</sup> <a name="ConfigurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationFile"></a>

```csharp
public ElasticloadbalancingproxyProxyConfigurationFile ConfigurationFile { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

The configuration file for the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_file ElasticloadbalancingproxyProxy#configuration_file}

---

##### `CustomerKmsKeyArn`<sup>Optional</sup> <a name="CustomerKmsKeyArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.customerKmsKeyArn"></a>

```csharp
public string CustomerKmsKeyArn { get; set; }
```

- *Type:* string

The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration.

Omit it to use a key owned by the service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#customer_kms_key_arn ElasticloadbalancingproxyProxy#customer_kms_key_arn}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.tags"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyTags[] Tags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>[]

The tags assigned to the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#tags ElasticloadbalancingproxyProxy#tags}

---

### ElasticloadbalancingproxyProxyConfigurationArchive <a name="ElasticloadbalancingproxyProxyConfigurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyConfigurationArchive {
    string ConfigurationBytes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive.property.configurationBytes">ConfigurationBytes</a></code> | <code>string</code> | The base64-encoded contents of the proxy configuration archive. |

---

##### `ConfigurationBytes`<sup>Optional</sup> <a name="ConfigurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive.property.configurationBytes"></a>

```csharp
public string ConfigurationBytes { get; set; }
```

- *Type:* string

The base64-encoded contents of the proxy configuration archive.

The decoded contents must be a valid ZIP archive with at least one entry. The archive can be at most 10 MB (10,485,760 bytes), with at most 50 entries and at most 50 MB (52,428,800 bytes) of uncompressed content.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes ElasticloadbalancingproxyProxy#configuration_bytes}

---

### ElasticloadbalancingproxyProxyConfigurationFile <a name="ElasticloadbalancingproxyProxyConfigurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyConfigurationFile {
    string ConfigurationBytes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile.property.configurationBytes">ConfigurationBytes</a></code> | <code>string</code> | The base64-encoded contents of the proxy configuration file. |

---

##### `ConfigurationBytes`<sup>Optional</sup> <a name="ConfigurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile.property.configurationBytes"></a>

```csharp
public string ConfigurationBytes { get; set; }
```

- *Type:* string

The base64-encoded contents of the proxy configuration file.

The decoded contents must be a valid Envoy bootstrap configuration for the requested proxy version, and can be at most 128 KB (131,072 bytes).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes ElasticloadbalancingproxyProxy#configuration_bytes}

---

### ElasticloadbalancingproxyProxyConfigurationMetadata <a name="ElasticloadbalancingproxyProxyConfigurationMetadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyConfigurationMetadata {

};
```


### ElasticloadbalancingproxyProxyIpAddressingConfiguration <a name="ElasticloadbalancingproxyProxyIpAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyIpAddressingConfiguration {
    string Ipv4Addressability,
    string Ipv6Addressability
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv4Addressability">Ipv4Addressability</a></code> | <code>string</code> | The IPv4 addressability of the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv6Addressability">Ipv6Addressability</a></code> | <code>string</code> | The IPv6 addressability of the proxy. |

---

##### `Ipv4Addressability`<sup>Required</sup> <a name="Ipv4Addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv4Addressability"></a>

```csharp
public string Ipv4Addressability { get; set; }
```

- *Type:* string

The IPv4 addressability of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_4_addressability ElasticloadbalancingproxyProxy#ipv_4_addressability}

---

##### `Ipv6Addressability`<sup>Required</sup> <a name="Ipv6Addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv6Addressability"></a>

```csharp
public string Ipv6Addressability { get; set; }
```

- *Type:* string

The IPv6 addressability of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_6_addressability ElasticloadbalancingproxyProxy#ipv_6_addressability}

---

### ElasticloadbalancingproxyProxyTags <a name="ElasticloadbalancingproxyProxyTags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyTags {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.key">Key</a></code> | <code>string</code> | The key of the tag. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.value">Value</a></code> | <code>string</code> | The value of the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The key of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#key ElasticloadbalancingproxyProxy#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The value of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#value ElasticloadbalancingproxyProxy#value}

---

## Classes <a name="Classes" id="Classes"></a>

### ElasticloadbalancingproxyProxyAttributesList <a name="ElasticloadbalancingproxyProxyAttributesList" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyAttributesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.get"></a>

```csharp
private ElasticloadbalancingproxyProxyAttributesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.internalValue"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyAttributes[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>[]

---


### ElasticloadbalancingproxyProxyAttributesOutputReference <a name="ElasticloadbalancingproxyProxyAttributesOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyAttributesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyAttributes InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>

---


### ElasticloadbalancingproxyProxyAvailabilityZonesList <a name="ElasticloadbalancingproxyProxyAvailabilityZonesList" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyAvailabilityZonesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.get"></a>

```csharp
private ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference <a name="ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId">SubnetId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId">ZoneId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName">ZoneName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones">ElasticloadbalancingproxyProxyAvailabilityZones</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `SubnetId`<sup>Required</sup> <a name="SubnetId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId"></a>

```csharp
public string SubnetId { get; }
```

- *Type:* string

---

##### `ZoneId`<sup>Required</sup> <a name="ZoneId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId"></a>

```csharp
public string ZoneId { get; }
```

- *Type:* string

---

##### `ZoneName`<sup>Required</sup> <a name="ZoneName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName"></a>

```csharp
public string ZoneName { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue"></a>

```csharp
public ElasticloadbalancingproxyProxyAvailabilityZones InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones">ElasticloadbalancingproxyProxyAvailabilityZones</a>

---


### ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference <a name="ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resetConfigurationBytes">ResetConfigurationBytes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetConfigurationBytes` <a name="ResetConfigurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resetConfigurationBytes"></a>

```csharp
private void ResetConfigurationBytes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytesInput">ConfigurationBytesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes">ConfigurationBytes</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ConfigurationBytesInput`<sup>Optional</sup> <a name="ConfigurationBytesInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytesInput"></a>

```csharp
public string ConfigurationBytesInput { get; }
```

- *Type:* string

---

##### `ConfigurationBytes`<sup>Required</sup> <a name="ConfigurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes"></a>

```csharp
public string ConfigurationBytes { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyConfigurationArchive InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

---


### ElasticloadbalancingproxyProxyConfigurationFileOutputReference <a name="ElasticloadbalancingproxyProxyConfigurationFileOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyConfigurationFileOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resetConfigurationBytes">ResetConfigurationBytes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetConfigurationBytes` <a name="ResetConfigurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resetConfigurationBytes"></a>

```csharp
private void ResetConfigurationBytes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytesInput">ConfigurationBytesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes">ConfigurationBytes</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ConfigurationBytesInput`<sup>Optional</sup> <a name="ConfigurationBytesInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytesInput"></a>

```csharp
public string ConfigurationBytesInput { get; }
```

- *Type:* string

---

##### `ConfigurationBytes`<sup>Required</sup> <a name="ConfigurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes"></a>

```csharp
public string ConfigurationBytes { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyConfigurationFile InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

---


### ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference <a name="ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash">ConfigArchiveHash</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt">ConfigArchiveLastUpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash">ConfigFileHash</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt">ConfigFileLastUpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata">ElasticloadbalancingproxyProxyConfigurationMetadata</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ConfigArchiveHash`<sup>Required</sup> <a name="ConfigArchiveHash" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash"></a>

```csharp
public string ConfigArchiveHash { get; }
```

- *Type:* string

---

##### `ConfigArchiveLastUpdatedAt`<sup>Required</sup> <a name="ConfigArchiveLastUpdatedAt" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt"></a>

```csharp
public string ConfigArchiveLastUpdatedAt { get; }
```

- *Type:* string

---

##### `ConfigFileHash`<sup>Required</sup> <a name="ConfigFileHash" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash"></a>

```csharp
public string ConfigFileHash { get; }
```

- *Type:* string

---

##### `ConfigFileLastUpdatedAt`<sup>Required</sup> <a name="ConfigFileLastUpdatedAt" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt"></a>

```csharp
public string ConfigFileLastUpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue"></a>

```csharp
public ElasticloadbalancingproxyProxyConfigurationMetadata InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata">ElasticloadbalancingproxyProxyConfigurationMetadata</a>

---


### ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference <a name="ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4AddressabilityInput">Ipv4AddressabilityInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6AddressabilityInput">Ipv6AddressabilityInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability">Ipv4Addressability</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability">Ipv6Addressability</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Ipv4AddressabilityInput`<sup>Optional</sup> <a name="Ipv4AddressabilityInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4AddressabilityInput"></a>

```csharp
public string Ipv4AddressabilityInput { get; }
```

- *Type:* string

---

##### `Ipv6AddressabilityInput`<sup>Optional</sup> <a name="Ipv6AddressabilityInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6AddressabilityInput"></a>

```csharp
public string Ipv6AddressabilityInput { get; }
```

- *Type:* string

---

##### `Ipv4Addressability`<sup>Required</sup> <a name="Ipv4Addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability"></a>

```csharp
public string Ipv4Addressability { get; }
```

- *Type:* string

---

##### `Ipv6Addressability`<sup>Required</sup> <a name="Ipv6Addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability"></a>

```csharp
public string Ipv6Addressability { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyIpAddressingConfiguration InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---


### ElasticloadbalancingproxyProxyTagsList <a name="ElasticloadbalancingproxyProxyTagsList" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.get"></a>

```csharp
private ElasticloadbalancingproxyProxyTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.internalValue"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>[]

---


### ElasticloadbalancingproxyProxyTagsOutputReference <a name="ElasticloadbalancingproxyProxyTagsOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new ElasticloadbalancingproxyProxyTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ElasticloadbalancingproxyProxyTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>

---



