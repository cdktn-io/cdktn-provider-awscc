# `credentialbrokerCredentialProviderPool` Submodule <a name="`credentialbrokerCredentialProviderPool` Submodule" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CredentialbrokerCredentialProviderPool <a name="CredentialbrokerCredentialProviderPool" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool | awscc_credentialbroker_credential_provider_pool}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool(scope: Construct, id: string, config: CredentialbrokerCredentialProviderPoolConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig">CredentialbrokerCredentialProviderPoolConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig">CredentialbrokerCredentialProviderPoolConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration">putEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration">putIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration">resetEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration">resetIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putEncryptionConfiguration` <a name="putEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration"></a>

```typescript
public putEncryptionConfiguration(value: CredentialbrokerCredentialProviderPoolEncryptionConfiguration): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---

##### `putIdentityCenterConfiguration` <a name="putIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration"></a>

```typescript
public putIdentityCenterConfiguration(value: CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags"></a>

```typescript
public putTags(value: IResolvable | CredentialbrokerCredentialProviderPoolTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]

---

##### `resetEncryptionConfiguration` <a name="resetEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration"></a>

```typescript
public resetEncryptionConfiguration(): void
```

##### `resetIdentityCenterConfiguration` <a name="resetIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration"></a>

```typescript
public resetIdentityCenterConfiguration(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags"></a>

```typescript
public resetTags(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the CredentialbrokerCredentialProviderPool to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing CredentialbrokerCredentialProviderPool that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the CredentialbrokerCredentialProviderPool to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn">credentialProviderPoolArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier">credentialProviderPoolIdentifier</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration">encryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn">identityCenterApplicationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration">identityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput">encryptionConfigurationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput">identityCenterConfigurationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `credentialProviderPoolArn`<sup>Required</sup> <a name="credentialProviderPoolArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn"></a>

```typescript
public readonly credentialProviderPoolArn: string;
```

- *Type:* string

---

##### `credentialProviderPoolIdentifier`<sup>Required</sup> <a name="credentialProviderPoolIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier"></a>

```typescript
public readonly credentialProviderPoolIdentifier: string;
```

- *Type:* string

---

##### `encryptionConfiguration`<sup>Required</sup> <a name="encryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration"></a>

```typescript
public readonly encryptionConfiguration: CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `identityCenterApplicationArn`<sup>Required</sup> <a name="identityCenterApplicationArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn"></a>

```typescript
public readonly identityCenterApplicationArn: string;
```

- *Type:* string

---

##### `identityCenterConfiguration`<sup>Required</sup> <a name="identityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration"></a>

```typescript
public readonly identityCenterConfiguration: CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a>

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags"></a>

```typescript
public readonly tags: CredentialbrokerCredentialProviderPoolTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `encryptionConfigurationInput`<sup>Optional</sup> <a name="encryptionConfigurationInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput"></a>

```typescript
public readonly encryptionConfigurationInput: IResolvable | CredentialbrokerCredentialProviderPoolEncryptionConfiguration;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---

##### `identityCenterConfigurationInput`<sup>Optional</sup> <a name="identityCenterConfigurationInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput"></a>

```typescript
public readonly identityCenterConfigurationInput: IResolvable | CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | CredentialbrokerCredentialProviderPoolTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### CredentialbrokerCredentialProviderPoolConfig <a name="CredentialbrokerCredentialProviderPoolConfig" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const credentialbrokerCredentialProviderPoolConfig: credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name">name</a></code> | <code>string</code> | The name of a credential provider pool. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration">encryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration \| CredentialbrokerCredentialProviderPool#encryption_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration">identityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration \| CredentialbrokerCredentialProviderPool#identity_center_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]</code> | An array of key-value pairs to apply to this resource. You can specify up to 50 tags. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of a credential provider pool.

Must be unique among the pools that currently exist in
your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted
pool's name becomes available for reuse.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#name | CredentialbrokerCredentialProviderPool#name}

---

##### `encryptionConfiguration`<sup>Optional</sup> <a name="encryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration"></a>

```typescript
public readonly encryptionConfiguration: CredentialbrokerCredentialProviderPoolEncryptionConfiguration;
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration | CredentialbrokerCredentialProviderPool#encryption_configuration}.

---

##### `identityCenterConfiguration`<sup>Optional</sup> <a name="identityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration"></a>

```typescript
public readonly identityCenterConfiguration: CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration;
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration | CredentialbrokerCredentialProviderPool#identity_center_configuration}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | CredentialbrokerCredentialProviderPoolTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]

An array of key-value pairs to apply to this resource. You can specify up to 50 tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#tags | CredentialbrokerCredentialProviderPool#tags}

---

### CredentialbrokerCredentialProviderPoolEncryptionConfiguration <a name="CredentialbrokerCredentialProviderPoolEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const credentialbrokerCredentialProviderPoolEncryptionConfiguration: credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged">customerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed \| CredentialbrokerCredentialProviderPool#customer_managed}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged">serviceManaged</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed \| CredentialbrokerCredentialProviderPool#service_managed}. |

---

##### `customerManaged`<sup>Optional</sup> <a name="customerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged"></a>

```typescript
public readonly customerManaged: CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged;
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed | CredentialbrokerCredentialProviderPool#customer_managed}.

---

##### `serviceManaged`<sup>Optional</sup> <a name="serviceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged"></a>

```typescript
public readonly serviceManaged: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed | CredentialbrokerCredentialProviderPool#service_managed}.

---

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const credentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged: credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier">kmsKeyIdentifier</a></code> | <code>string</code> | The ARN of the customer managed AWS KMS key. |

---

##### `kmsKeyIdentifier`<sup>Optional</sup> <a name="kmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier"></a>

```typescript
public readonly kmsKeyIdentifier: string;
```

- *Type:* string

The ARN of the customer managed AWS KMS key.

A key ID, alias name or alias ARN is not accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#kms_key_identifier | CredentialbrokerCredentialProviderPool#kms_key_identifier}

---

### CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const credentialbrokerCredentialProviderPoolIdentityCenterConfiguration: credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn">idcInstanceArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn \| CredentialbrokerCredentialProviderPool#idc_instance_arn}. |

---

##### `idcInstanceArn`<sup>Optional</sup> <a name="idcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn"></a>

```typescript
public readonly idcInstanceArn: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn | CredentialbrokerCredentialProviderPool#idc_instance_arn}.

---

### CredentialbrokerCredentialProviderPoolTags <a name="CredentialbrokerCredentialProviderPoolTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const credentialbrokerCredentialProviderPoolTags: credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key">key</a></code> | <code>string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value">value</a></code> | <code>string</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#key | CredentialbrokerCredentialProviderPool#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#value | CredentialbrokerCredentialProviderPool#value}

---

## Classes <a name="Classes" id="Classes"></a>

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier">resetKmsKeyIdentifier</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKmsKeyIdentifier` <a name="resetKmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier"></a>

```typescript
public resetKmsKeyIdentifier(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput">kmsKeyIdentifierInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier">kmsKeyIdentifier</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `kmsKeyIdentifierInput`<sup>Optional</sup> <a name="kmsKeyIdentifierInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput"></a>

```typescript
public readonly kmsKeyIdentifierInput: string;
```

- *Type:* string

---

##### `kmsKeyIdentifier`<sup>Required</sup> <a name="kmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier"></a>

```typescript
public readonly kmsKeyIdentifier: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---


### CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged">putCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged">resetCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged">resetServiceManaged</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCustomerManaged` <a name="putCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged"></a>

```typescript
public putCustomerManaged(value: CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---

##### `resetCustomerManaged` <a name="resetCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged"></a>

```typescript
public resetCustomerManaged(): void
```

##### `resetServiceManaged` <a name="resetServiceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged"></a>

```typescript
public resetServiceManaged(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged">customerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput">customerManagedInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput">serviceManagedInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged">serviceManaged</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `customerManaged`<sup>Required</sup> <a name="customerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged"></a>

```typescript
public readonly customerManaged: CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a>

---

##### `customerManagedInput`<sup>Optional</sup> <a name="customerManagedInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput"></a>

```typescript
public readonly customerManagedInput: IResolvable | CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---

##### `serviceManagedInput`<sup>Optional</sup> <a name="serviceManagedInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput"></a>

```typescript
public readonly serviceManagedInput: string;
```

- *Type:* string

---

##### `serviceManaged`<sup>Required</sup> <a name="serviceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged"></a>

```typescript
public readonly serviceManaged: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CredentialbrokerCredentialProviderPoolEncryptionConfiguration;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---


### CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn">resetIdcInstanceArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIdcInstanceArn` <a name="resetIdcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn"></a>

```typescript
public resetIdcInstanceArn(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput">idcInstanceArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn">idcInstanceArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `idcInstanceArnInput`<sup>Optional</sup> <a name="idcInstanceArnInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput"></a>

```typescript
public readonly idcInstanceArnInput: string;
```

- *Type:* string

---

##### `idcInstanceArn`<sup>Required</sup> <a name="idcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn"></a>

```typescript
public readonly idcInstanceArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---


### CredentialbrokerCredentialProviderPoolTagsList <a name="CredentialbrokerCredentialProviderPoolTagsList" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get"></a>

```typescript
public get(index: number): CredentialbrokerCredentialProviderPoolTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CredentialbrokerCredentialProviderPoolTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]

---


### CredentialbrokerCredentialProviderPoolTagsOutputReference <a name="CredentialbrokerCredentialProviderPoolTagsOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer"></a>

```typescript
import { credentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CredentialbrokerCredentialProviderPoolTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>

---



