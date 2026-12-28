# `networkmanagerSseConnectTransitGatewayAttachment` Submodule <a name="`networkmanagerSseConnectTransitGatewayAttachment` Submodule" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### NetworkmanagerSseConnectTransitGatewayAttachment <a name="NetworkmanagerSseConnectTransitGatewayAttachment" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment | awscc_networkmanager_sse_connect_transit_gateway_attachment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer"></a>

```java
import io.cdktn.providers.awscc.networkmanager_sse_connect_transit_gateway_attachment.NetworkmanagerSseConnectTransitGatewayAttachment;

NetworkmanagerSseConnectTransitGatewayAttachment.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .sseConnectId(java.lang.String)
    .transitGatewayArn(java.lang.String)
//  .tags(IResolvable|java.util.List<NetworkmanagerSseConnectTransitGatewayAttachmentTags>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.sseConnectId">sseConnectId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id \| NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.transitGatewayArn">transitGatewayArn</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn \| NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>></code> | An array of key-value pairs to apply to this resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `sseConnectId`<sup>Required</sup> <a name="sseConnectId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.sseConnectId"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id | NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}.

---

##### `transitGatewayArn`<sup>Required</sup> <a name="transitGatewayArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.transitGatewayArn"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn | NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>>

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#tags | NetworkmanagerSseConnectTransitGatewayAttachment#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<NetworkmanagerSseConnectTransitGatewayAttachmentTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>>

---

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetTags"></a>

```java
public void resetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a NetworkmanagerSseConnectTransitGatewayAttachment resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct"></a>

```java
import io.cdktn.providers.awscc.networkmanager_sse_connect_transit_gateway_attachment.NetworkmanagerSseConnectTransitGatewayAttachment;

NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.networkmanager_sse_connect_transit_gateway_attachment.NetworkmanagerSseConnectTransitGatewayAttachment;

NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.networkmanager_sse_connect_transit_gateway_attachment.NetworkmanagerSseConnectTransitGatewayAttachment;

NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.networkmanager_sse_connect_transit_gateway_attachment.NetworkmanagerSseConnectTransitGatewayAttachment;

NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a NetworkmanagerSseConnectTransitGatewayAttachment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the NetworkmanagerSseConnectTransitGatewayAttachment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing NetworkmanagerSseConnectTransitGatewayAttachment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the NetworkmanagerSseConnectTransitGatewayAttachment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId">ownerAccountId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn">sseConnectTransitGatewayAttachmentArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId">sseConnectTransitGatewayAttachmentId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.state">state</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList">NetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId">transitGatewayAttachmentId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectIdInput">sseConnectIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArnInput">transitGatewayArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId">sseConnectId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn">transitGatewayArn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `ownerAccountId`<sup>Required</sup> <a name="ownerAccountId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId"></a>

```java
public java.lang.String getOwnerAccountId();
```

- *Type:* java.lang.String

---

##### `sseConnectTransitGatewayAttachmentArn`<sup>Required</sup> <a name="sseConnectTransitGatewayAttachmentArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn"></a>

```java
public java.lang.String getSseConnectTransitGatewayAttachmentArn();
```

- *Type:* java.lang.String

---

##### `sseConnectTransitGatewayAttachmentId`<sup>Required</sup> <a name="sseConnectTransitGatewayAttachmentId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId"></a>

```java
public java.lang.String getSseConnectTransitGatewayAttachmentId();
```

- *Type:* java.lang.String

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.state"></a>

```java
public java.lang.String getState();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tags"></a>

```java
public NetworkmanagerSseConnectTransitGatewayAttachmentTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList">NetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a>

---

##### `transitGatewayAttachmentId`<sup>Required</sup> <a name="transitGatewayAttachmentId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId"></a>

```java
public java.lang.String getTransitGatewayAttachmentId();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `sseConnectIdInput`<sup>Optional</sup> <a name="sseConnectIdInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectIdInput"></a>

```java
public java.lang.String getSseConnectIdInput();
```

- *Type:* java.lang.String

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tagsInput"></a>

```java
public IResolvable|java.util.List<NetworkmanagerSseConnectTransitGatewayAttachmentTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>>

---

##### `transitGatewayArnInput`<sup>Optional</sup> <a name="transitGatewayArnInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArnInput"></a>

```java
public java.lang.String getTransitGatewayArnInput();
```

- *Type:* java.lang.String

---

##### `sseConnectId`<sup>Required</sup> <a name="sseConnectId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId"></a>

```java
public java.lang.String getSseConnectId();
```

- *Type:* java.lang.String

---

##### `transitGatewayArn`<sup>Required</sup> <a name="transitGatewayArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn"></a>

```java
public java.lang.String getTransitGatewayArn();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### NetworkmanagerSseConnectTransitGatewayAttachmentConfig <a name="NetworkmanagerSseConnectTransitGatewayAttachmentConfig" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.networkmanager_sse_connect_transit_gateway_attachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig;

NetworkmanagerSseConnectTransitGatewayAttachmentConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .sseConnectId(java.lang.String)
    .transitGatewayArn(java.lang.String)
//  .tags(IResolvable|java.util.List<NetworkmanagerSseConnectTransitGatewayAttachmentTags>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.sseConnectId">sseConnectId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id \| NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.transitGatewayArn">transitGatewayArn</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn \| NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>></code> | An array of key-value pairs to apply to this resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `sseConnectId`<sup>Required</sup> <a name="sseConnectId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.sseConnectId"></a>

```java
public java.lang.String getSseConnectId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id | NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}.

---

##### `transitGatewayArn`<sup>Required</sup> <a name="transitGatewayArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.transitGatewayArn"></a>

```java
public java.lang.String getTransitGatewayArn();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn | NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.tags"></a>

```java
public IResolvable|java.util.List<NetworkmanagerSseConnectTransitGatewayAttachmentTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>>

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#tags | NetworkmanagerSseConnectTransitGatewayAttachment#tags}

---

### NetworkmanagerSseConnectTransitGatewayAttachmentTags <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.networkmanager_sse_connect_transit_gateway_attachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags;

NetworkmanagerSseConnectTransitGatewayAttachmentTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.key">key</a></code> | <code>java.lang.String</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.value">value</a></code> | <code>java.lang.String</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#key | NetworkmanagerSseConnectTransitGatewayAttachment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#value | NetworkmanagerSseConnectTransitGatewayAttachment#value}

---

## Classes <a name="Classes" id="Classes"></a>

### NetworkmanagerSseConnectTransitGatewayAttachmentTagsList <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTagsList" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.networkmanager_sse_connect_transit_gateway_attachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList;

new NetworkmanagerSseConnectTransitGatewayAttachmentTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get"></a>

```java
public NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<NetworkmanagerSseConnectTransitGatewayAttachmentTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>>

---


### NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.networkmanager_sse_connect_transit_gateway_attachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference;

new NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|NetworkmanagerSseConnectTransitGatewayAttachmentTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>

---



