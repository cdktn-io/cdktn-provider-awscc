# `networkmanagerSseConnectTransitGatewayAttachment` Submodule <a name="`networkmanagerSseConnectTransitGatewayAttachment` Submodule" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### NetworkmanagerSseConnectTransitGatewayAttachment <a name="NetworkmanagerSseConnectTransitGatewayAttachment" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment | awscc_networkmanager_sse_connect_transit_gateway_attachment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer"></a>

```typescript
import { networkmanagerSseConnectTransitGatewayAttachment } from '@cdktn/provider-awscc'

new networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment(scope: Construct, id: string, config: NetworkmanagerSseConnectTransitGatewayAttachmentConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig">NetworkmanagerSseConnectTransitGatewayAttachmentConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig">NetworkmanagerSseConnectTransitGatewayAttachmentConfig</a>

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

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags"></a>

```typescript
public putTags(value: IResolvable | NetworkmanagerSseConnectTransitGatewayAttachmentTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>[]

---

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetTags"></a>

```typescript
public resetTags(): void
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

```typescript
import { networkmanagerSseConnectTransitGatewayAttachment } from '@cdktn/provider-awscc'

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement"></a>

```typescript
import { networkmanagerSseConnectTransitGatewayAttachment } from '@cdktn/provider-awscc'

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource"></a>

```typescript
import { networkmanagerSseConnectTransitGatewayAttachment } from '@cdktn/provider-awscc'

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport"></a>

```typescript
import { networkmanagerSseConnectTransitGatewayAttachment } from '@cdktn/provider-awscc'

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a NetworkmanagerSseConnectTransitGatewayAttachment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the NetworkmanagerSseConnectTransitGatewayAttachment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing NetworkmanagerSseConnectTransitGatewayAttachment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the NetworkmanagerSseConnectTransitGatewayAttachment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId">ownerAccountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn">sseConnectTransitGatewayAttachmentArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId">sseConnectTransitGatewayAttachmentId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.state">state</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList">NetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId">transitGatewayAttachmentId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectIdInput">sseConnectIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArnInput">transitGatewayArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId">sseConnectId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn">transitGatewayArn</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `ownerAccountId`<sup>Required</sup> <a name="ownerAccountId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId"></a>

```typescript
public readonly ownerAccountId: string;
```

- *Type:* string

---

##### `sseConnectTransitGatewayAttachmentArn`<sup>Required</sup> <a name="sseConnectTransitGatewayAttachmentArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn"></a>

```typescript
public readonly sseConnectTransitGatewayAttachmentArn: string;
```

- *Type:* string

---

##### `sseConnectTransitGatewayAttachmentId`<sup>Required</sup> <a name="sseConnectTransitGatewayAttachmentId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId"></a>

```typescript
public readonly sseConnectTransitGatewayAttachmentId: string;
```

- *Type:* string

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.state"></a>

```typescript
public readonly state: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tags"></a>

```typescript
public readonly tags: NetworkmanagerSseConnectTransitGatewayAttachmentTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList">NetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a>

---

##### `transitGatewayAttachmentId`<sup>Required</sup> <a name="transitGatewayAttachmentId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId"></a>

```typescript
public readonly transitGatewayAttachmentId: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `sseConnectIdInput`<sup>Optional</sup> <a name="sseConnectIdInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectIdInput"></a>

```typescript
public readonly sseConnectIdInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | NetworkmanagerSseConnectTransitGatewayAttachmentTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>[]

---

##### `transitGatewayArnInput`<sup>Optional</sup> <a name="transitGatewayArnInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArnInput"></a>

```typescript
public readonly transitGatewayArnInput: string;
```

- *Type:* string

---

##### `sseConnectId`<sup>Required</sup> <a name="sseConnectId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId"></a>

```typescript
public readonly sseConnectId: string;
```

- *Type:* string

---

##### `transitGatewayArn`<sup>Required</sup> <a name="transitGatewayArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn"></a>

```typescript
public readonly transitGatewayArn: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### NetworkmanagerSseConnectTransitGatewayAttachmentConfig <a name="NetworkmanagerSseConnectTransitGatewayAttachmentConfig" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.Initializer"></a>

```typescript
import { networkmanagerSseConnectTransitGatewayAttachment } from '@cdktn/provider-awscc'

const networkmanagerSseConnectTransitGatewayAttachmentConfig: networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.sseConnectId">sseConnectId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id \| NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.transitGatewayArn">transitGatewayArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn \| NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>[]</code> | An array of key-value pairs to apply to this resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `sseConnectId`<sup>Required</sup> <a name="sseConnectId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.sseConnectId"></a>

```typescript
public readonly sseConnectId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id | NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}.

---

##### `transitGatewayArn`<sup>Required</sup> <a name="transitGatewayArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.transitGatewayArn"></a>

```typescript
public readonly transitGatewayArn: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn | NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | NetworkmanagerSseConnectTransitGatewayAttachmentTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>[]

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#tags | NetworkmanagerSseConnectTransitGatewayAttachment#tags}

---

### NetworkmanagerSseConnectTransitGatewayAttachmentTags <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.Initializer"></a>

```typescript
import { networkmanagerSseConnectTransitGatewayAttachment } from '@cdktn/provider-awscc'

const networkmanagerSseConnectTransitGatewayAttachmentTags: networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.key">key</a></code> | <code>string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.value">value</a></code> | <code>string</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#key | NetworkmanagerSseConnectTransitGatewayAttachment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#value | NetworkmanagerSseConnectTransitGatewayAttachment#value}

---

## Classes <a name="Classes" id="Classes"></a>

### NetworkmanagerSseConnectTransitGatewayAttachmentTagsList <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTagsList" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer"></a>

```typescript
import { networkmanagerSseConnectTransitGatewayAttachment } from '@cdktn/provider-awscc'

new networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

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

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get"></a>

```typescript
public get(index: number): NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | NetworkmanagerSseConnectTransitGatewayAttachmentTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>[]

---


### NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer"></a>

```typescript
import { networkmanagerSseConnectTransitGatewayAttachment } from '@cdktn/provider-awscc'

new networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | NetworkmanagerSseConnectTransitGatewayAttachmentTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>

---



