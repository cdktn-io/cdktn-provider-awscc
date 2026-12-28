# `ecrPublicPremiumRepository` Submodule <a name="`ecrPublicPremiumRepository` Submodule" id="@cdktn/provider-awscc.ecrPublicPremiumRepository"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EcrPublicPremiumRepository <a name="EcrPublicPremiumRepository" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository | awscc_ecr_public_premium_repository}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

new ecrPublicPremiumRepository.EcrPublicPremiumRepository(scope: Construct, id: string, config: EcrPublicPremiumRepositoryConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig">EcrPublicPremiumRepositoryConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig">EcrPublicPremiumRepositoryConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData">putRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryCatalogData">resetRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryPolicyText">resetRepositoryPolicyText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetState">resetState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putRepositoryCatalogData` <a name="putRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData"></a>

```typescript
public putRepositoryCatalogData(value: EcrPublicPremiumRepositoryRepositoryCatalogData): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags"></a>

```typescript
public putTags(value: IResolvable | EcrPublicPremiumRepositoryTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]

---

##### `resetRepositoryCatalogData` <a name="resetRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryCatalogData"></a>

```typescript
public resetRepositoryCatalogData(): void
```

##### `resetRepositoryPolicyText` <a name="resetRepositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryPolicyText"></a>

```typescript
public resetRepositoryPolicyText(): void
```

##### `resetState` <a name="resetState" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetState"></a>

```typescript
public resetState(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetTags"></a>

```typescript
public resetTags(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a EcrPublicPremiumRepository resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a EcrPublicPremiumRepository resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the EcrPublicPremiumRepository to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing EcrPublicPremiumRepository that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the EcrPublicPremiumRepository to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData">repositoryCatalogData</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri">repositoryUri</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput">marketplaceProductsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput">repositoryCatalogDataInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput">repositoryNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput">repositoryPolicyTextInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput">stateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts">marketplaceProducts</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName">repositoryName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText">repositoryPolicyText</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state">state</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `repositoryCatalogData`<sup>Required</sup> <a name="repositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData"></a>

```typescript
public readonly repositoryCatalogData: EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a>

---

##### `repositoryUri`<sup>Required</sup> <a name="repositoryUri" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri"></a>

```typescript
public readonly repositoryUri: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags"></a>

```typescript
public readonly tags: EcrPublicPremiumRepositoryTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a>

---

##### `marketplaceProductsInput`<sup>Optional</sup> <a name="marketplaceProductsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput"></a>

```typescript
public readonly marketplaceProductsInput: string[];
```

- *Type:* string[]

---

##### `repositoryCatalogDataInput`<sup>Optional</sup> <a name="repositoryCatalogDataInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput"></a>

```typescript
public readonly repositoryCatalogDataInput: IResolvable | EcrPublicPremiumRepositoryRepositoryCatalogData;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---

##### `repositoryNameInput`<sup>Optional</sup> <a name="repositoryNameInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput"></a>

```typescript
public readonly repositoryNameInput: string;
```

- *Type:* string

---

##### `repositoryPolicyTextInput`<sup>Optional</sup> <a name="repositoryPolicyTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput"></a>

```typescript
public readonly repositoryPolicyTextInput: string;
```

- *Type:* string

---

##### `stateInput`<sup>Optional</sup> <a name="stateInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput"></a>

```typescript
public readonly stateInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | EcrPublicPremiumRepositoryTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]

---

##### `marketplaceProducts`<sup>Required</sup> <a name="marketplaceProducts" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts"></a>

```typescript
public readonly marketplaceProducts: string[];
```

- *Type:* string[]

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName"></a>

```typescript
public readonly repositoryName: string;
```

- *Type:* string

---

##### `repositoryPolicyText`<sup>Required</sup> <a name="repositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText"></a>

```typescript
public readonly repositoryPolicyText: string;
```

- *Type:* string

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state"></a>

```typescript
public readonly state: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### EcrPublicPremiumRepositoryConfig <a name="EcrPublicPremiumRepositoryConfig" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.Initializer"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

const ecrPublicPremiumRepositoryConfig: ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts">marketplaceProducts</a></code> | <code>string[]</code> | The IDs of the AWS Marketplace products that grant access to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName">repositoryName</a></code> | <code>string</code> | The name to use for the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData">repositoryCatalogData</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | The details about the premium repository that are displayed in the Amazon ECR Public Gallery. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText">repositoryPolicyText</a></code> | <code>string</code> | The JSON repository policy text to apply to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state">state</a></code> | <code>string</code> | The state of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]</code> | An array of key-value pairs to apply to this resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `marketplaceProducts`<sup>Required</sup> <a name="marketplaceProducts" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts"></a>

```typescript
public readonly marketplaceProducts: string[];
```

- *Type:* string[]

The IDs of the AWS Marketplace products that grant access to the premium repository.

Buyers entitled to any of these products can pull from the repository. You must own each product as an AWS Marketplace seller.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#marketplace_products | EcrPublicPremiumRepository#marketplace_products}

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName"></a>

```typescript
public readonly repositoryName: string;
```

- *Type:* string

The name to use for the premium repository.

The repository name may be specified on its own (such as nginx-web-app) or it can be prepended with a namespace to group the repository into a category (such as project-a/nginx-web-app). You can't change the name after the repository is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_name | EcrPublicPremiumRepository#repository_name}

---

##### `repositoryCatalogData`<sup>Optional</sup> <a name="repositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData"></a>

```typescript
public readonly repositoryCatalogData: EcrPublicPremiumRepositoryRepositoryCatalogData;
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

The details about the premium repository that are displayed in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_catalog_data | EcrPublicPremiumRepository#repository_catalog_data}

---

##### `repositoryPolicyText`<sup>Optional</sup> <a name="repositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText"></a>

```typescript
public readonly repositoryPolicyText: string;
```

- *Type:* string

The JSON repository policy text to apply to the premium repository.

The policy controls access for the publisher's principals. It doesn't control which buyers can pull images; their AWS Marketplace entitlements do. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policy-examples.html in the Amazon ECR Public User Guide.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_policy_text | EcrPublicPremiumRepository#repository_policy_text}

---

##### `state`<sup>Optional</sup> <a name="state" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state"></a>

```typescript
public readonly state: string;
```

- *Type:* string

The state of the premium repository.

In DRAFT, only the publisher can access the repository. In AVAILABLE, entitled buyers can pull from the repository and it can appear in the Amazon ECR Public Gallery. In HIDDEN, entitled buyers can still pull but the repository doesn't appear in the Gallery. You can create a repository in DRAFT or AVAILABLE, but not HIDDEN. If you don't specify a state, the repository is created in DRAFT. You can change DRAFT to AVAILABLE, and AVAILABLE to or from HIDDEN. You can't change the state back to DRAFT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#state | EcrPublicPremiumRepository#state}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | EcrPublicPremiumRepositoryTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#tags | EcrPublicPremiumRepository#tags}

---

### EcrPublicPremiumRepositoryRepositoryCatalogData <a name="EcrPublicPremiumRepositoryRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.Initializer"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

const ecrPublicPremiumRepositoryRepositoryCatalogData: ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText">aboutText</a></code> | <code>string</code> | Provide a detailed description of the repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures">architectures</a></code> | <code>string[]</code> | Select the system architectures that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories">categories</a></code> | <code>string[]</code> | Select up to three categories that describe the images in your repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems">operatingSystems</a></code> | <code>string[]</code> | Select the operating systems that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription">repositoryDescription</a></code> | <code>string</code> | The description of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText">usageText</a></code> | <code>string</code> | Provide detailed information about how to use the images in the repository. |

---

##### `aboutText`<sup>Optional</sup> <a name="aboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText"></a>

```typescript
public readonly aboutText: string;
```

- *Type:* string

Provide a detailed description of the repository.

Identify what is included in the repository, any licensing details, or other relevant information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#about_text | EcrPublicPremiumRepository#about_text}

---

##### `architectures`<sup>Optional</sup> <a name="architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures"></a>

```typescript
public readonly architectures: string[];
```

- *Type:* string[]

Select the system architectures that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#architectures | EcrPublicPremiumRepository#architectures}

---

##### `categories`<sup>Optional</sup> <a name="categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories"></a>

```typescript
public readonly categories: string[];
```

- *Type:* string[]

Select up to three categories that describe the images in your repository.

Categories help buyers find the repository in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#categories | EcrPublicPremiumRepository#categories}

---

##### `operatingSystems`<sup>Optional</sup> <a name="operatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems"></a>

```typescript
public readonly operatingSystems: string[];
```

- *Type:* string[]

Select the operating systems that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#operating_systems | EcrPublicPremiumRepository#operating_systems}

---

##### `repositoryDescription`<sup>Optional</sup> <a name="repositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription"></a>

```typescript
public readonly repositoryDescription: string;
```

- *Type:* string

The description of the premium repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_description | EcrPublicPremiumRepository#repository_description}

---

##### `usageText`<sup>Optional</sup> <a name="usageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText"></a>

```typescript
public readonly usageText: string;
```

- *Type:* string

Provide detailed information about how to use the images in the repository.

This provides context, support information, and additional usage details for users of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#usage_text | EcrPublicPremiumRepository#usage_text}

---

### EcrPublicPremiumRepositoryTags <a name="EcrPublicPremiumRepositoryTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.Initializer"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

const ecrPublicPremiumRepositoryTags: ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key">key</a></code> | <code>string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value">value</a></code> | <code>string</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The key name of the tag.

You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#key | EcrPublicPremiumRepository#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The value for the tag.

You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#value | EcrPublicPremiumRepository#value}

---

## Classes <a name="Classes" id="Classes"></a>

### EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference <a name="EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

new ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetAboutText">resetAboutText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetArchitectures">resetArchitectures</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetCategories">resetCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetOperatingSystems">resetOperatingSystems</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetRepositoryDescription">resetRepositoryDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetUsageText">resetUsageText</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAboutText` <a name="resetAboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetAboutText"></a>

```typescript
public resetAboutText(): void
```

##### `resetArchitectures` <a name="resetArchitectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetArchitectures"></a>

```typescript
public resetArchitectures(): void
```

##### `resetCategories` <a name="resetCategories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetCategories"></a>

```typescript
public resetCategories(): void
```

##### `resetOperatingSystems` <a name="resetOperatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetOperatingSystems"></a>

```typescript
public resetOperatingSystems(): void
```

##### `resetRepositoryDescription` <a name="resetRepositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetRepositoryDescription"></a>

```typescript
public resetRepositoryDescription(): void
```

##### `resetUsageText` <a name="resetUsageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetUsageText"></a>

```typescript
public resetUsageText(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput">aboutTextInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput">architecturesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput">categoriesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput">operatingSystemsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput">repositoryDescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput">usageTextInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText">aboutText</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures">architectures</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories">categories</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems">operatingSystems</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription">repositoryDescription</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText">usageText</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `aboutTextInput`<sup>Optional</sup> <a name="aboutTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput"></a>

```typescript
public readonly aboutTextInput: string;
```

- *Type:* string

---

##### `architecturesInput`<sup>Optional</sup> <a name="architecturesInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput"></a>

```typescript
public readonly architecturesInput: string[];
```

- *Type:* string[]

---

##### `categoriesInput`<sup>Optional</sup> <a name="categoriesInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput"></a>

```typescript
public readonly categoriesInput: string[];
```

- *Type:* string[]

---

##### `operatingSystemsInput`<sup>Optional</sup> <a name="operatingSystemsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput"></a>

```typescript
public readonly operatingSystemsInput: string[];
```

- *Type:* string[]

---

##### `repositoryDescriptionInput`<sup>Optional</sup> <a name="repositoryDescriptionInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput"></a>

```typescript
public readonly repositoryDescriptionInput: string;
```

- *Type:* string

---

##### `usageTextInput`<sup>Optional</sup> <a name="usageTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput"></a>

```typescript
public readonly usageTextInput: string;
```

- *Type:* string

---

##### `aboutText`<sup>Required</sup> <a name="aboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText"></a>

```typescript
public readonly aboutText: string;
```

- *Type:* string

---

##### `architectures`<sup>Required</sup> <a name="architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures"></a>

```typescript
public readonly architectures: string[];
```

- *Type:* string[]

---

##### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories"></a>

```typescript
public readonly categories: string[];
```

- *Type:* string[]

---

##### `operatingSystems`<sup>Required</sup> <a name="operatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems"></a>

```typescript
public readonly operatingSystems: string[];
```

- *Type:* string[]

---

##### `repositoryDescription`<sup>Required</sup> <a name="repositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription"></a>

```typescript
public readonly repositoryDescription: string;
```

- *Type:* string

---

##### `usageText`<sup>Required</sup> <a name="usageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText"></a>

```typescript
public readonly usageText: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EcrPublicPremiumRepositoryRepositoryCatalogData;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---


### EcrPublicPremiumRepositoryTagsList <a name="EcrPublicPremiumRepositoryTagsList" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

new ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get"></a>

```typescript
public get(index: number): EcrPublicPremiumRepositoryTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EcrPublicPremiumRepositoryTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]

---


### EcrPublicPremiumRepositoryTagsOutputReference <a name="EcrPublicPremiumRepositoryTagsOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer"></a>

```typescript
import { ecrPublicPremiumRepository } from '@cdktn/provider-awscc'

new ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EcrPublicPremiumRepositoryTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>

---



