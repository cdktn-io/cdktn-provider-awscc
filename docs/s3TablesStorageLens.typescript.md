# `s3TablesStorageLens` Submodule <a name="`s3TablesStorageLens` Submodule" id="@cdktn/provider-awscc.s3TablesStorageLens"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### S3TablesStorageLens <a name="S3TablesStorageLens" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens awscc_s3tables_storage_lens}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLens(scope: Construct, id: string, config: S3TablesStorageLensConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig">S3TablesStorageLensConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig">S3TablesStorageLensConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putAwsOrg">putAwsOrg</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport">putDataExport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude">putExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude">putInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetAwsOrg">resetAwsOrg</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetDataExport">resetDataExport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetExclude">resetExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetInclude">resetInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAwsOrg` <a name="putAwsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putAwsOrg"></a>

```typescript
public putAwsOrg(value: S3TablesStorageLensAwsOrg): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putAwsOrg.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

---

##### `putDataExport` <a name="putDataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport"></a>

```typescript
public putDataExport(value: S3TablesStorageLensDataExport): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

---

##### `putExclude` <a name="putExclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude"></a>

```typescript
public putExclude(value: S3TablesStorageLensExclude): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

---

##### `putInclude` <a name="putInclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude"></a>

```typescript
public putInclude(value: S3TablesStorageLensInclude): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putTags"></a>

```typescript
public putTags(value: IResolvable | S3TablesStorageLensTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>[]

---

##### `resetAwsOrg` <a name="resetAwsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetAwsOrg"></a>

```typescript
public resetAwsOrg(): void
```

##### `resetDataExport` <a name="resetDataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetDataExport"></a>

```typescript
public resetDataExport(): void
```

##### `resetExclude` <a name="resetExclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetExclude"></a>

```typescript
public resetExclude(): void
```

##### `resetInclude` <a name="resetInclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetInclude"></a>

```typescript
public resetInclude(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetTags"></a>

```typescript
public resetTags(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a S3TablesStorageLens resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isConstruct"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

s3TablesStorageLens.S3TablesStorageLens.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformElement"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

s3TablesStorageLens.S3TablesStorageLens.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformResource"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

s3TablesStorageLens.S3TablesStorageLens.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a S3TablesStorageLens resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the S3TablesStorageLens to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing S3TablesStorageLens that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the S3TablesStorageLens to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrg">awsOrg</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference">S3TablesStorageLensAwsOrgOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExport">dataExport</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference">S3TablesStorageLensDataExportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference">S3TablesStorageLensExcludeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.include">include</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference">S3TablesStorageLensIncludeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensArn">storageLensArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList">S3TablesStorageLensTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategoriesInput">advancedMetricsCategoriesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrgInput">awsOrgInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExportInput">dataExportInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.excludeInput">excludeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.includeInput">includeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationIdInput">storageLensConfigurationIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategories">advancedMetricsCategories</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationId">storageLensConfigurationId</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `awsOrg`<sup>Required</sup> <a name="awsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrg"></a>

```typescript
public readonly awsOrg: S3TablesStorageLensAwsOrgOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference">S3TablesStorageLensAwsOrgOutputReference</a>

---

##### `dataExport`<sup>Required</sup> <a name="dataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExport"></a>

```typescript
public readonly dataExport: S3TablesStorageLensDataExportOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference">S3TablesStorageLensDataExportOutputReference</a>

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.exclude"></a>

```typescript
public readonly exclude: S3TablesStorageLensExcludeOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference">S3TablesStorageLensExcludeOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.include"></a>

```typescript
public readonly include: S3TablesStorageLensIncludeOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference">S3TablesStorageLensIncludeOutputReference</a>

---

##### `storageLensArn`<sup>Required</sup> <a name="storageLensArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensArn"></a>

```typescript
public readonly storageLensArn: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tags"></a>

```typescript
public readonly tags: S3TablesStorageLensTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList">S3TablesStorageLensTagsList</a>

---

##### `advancedMetricsCategoriesInput`<sup>Optional</sup> <a name="advancedMetricsCategoriesInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategoriesInput"></a>

```typescript
public readonly advancedMetricsCategoriesInput: string[];
```

- *Type:* string[]

---

##### `awsOrgInput`<sup>Optional</sup> <a name="awsOrgInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrgInput"></a>

```typescript
public readonly awsOrgInput: IResolvable | S3TablesStorageLensAwsOrg;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

---

##### `dataExportInput`<sup>Optional</sup> <a name="dataExportInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExportInput"></a>

```typescript
public readonly dataExportInput: IResolvable | S3TablesStorageLensDataExport;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

---

##### `excludeInput`<sup>Optional</sup> <a name="excludeInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.excludeInput"></a>

```typescript
public readonly excludeInput: IResolvable | S3TablesStorageLensExclude;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

---

##### `includeInput`<sup>Optional</sup> <a name="includeInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.includeInput"></a>

```typescript
public readonly includeInput: IResolvable | S3TablesStorageLensInclude;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `storageLensConfigurationIdInput`<sup>Optional</sup> <a name="storageLensConfigurationIdInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationIdInput"></a>

```typescript
public readonly storageLensConfigurationIdInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | S3TablesStorageLensTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>[]

---

##### `advancedMetricsCategories`<sup>Required</sup> <a name="advancedMetricsCategories" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategories"></a>

```typescript
public readonly advancedMetricsCategories: string[];
```

- *Type:* string[]

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `storageLensConfigurationId`<sup>Required</sup> <a name="storageLensConfigurationId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationId"></a>

```typescript
public readonly storageLensConfigurationId: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### S3TablesStorageLensAwsOrg <a name="S3TablesStorageLensAwsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensAwsOrg: s3TablesStorageLens.S3TablesStorageLensAwsOrg = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg.property.arn">arn</a></code> | <code>string</code> | The ARN of the AWS Organization. |

---

##### `arn`<sup>Optional</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

The ARN of the AWS Organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}

---

### S3TablesStorageLensConfig <a name="S3TablesStorageLensConfig" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensConfig: s3TablesStorageLens.S3TablesStorageLensConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.advancedMetricsCategories">advancedMetricsCategories</a></code> | <code>string[]</code> | The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Indicates whether the Storage Lens configuration is enabled. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.storageLensConfigurationId">storageLensConfigurationId</a></code> | <code>string</code> | The customer-provided identifier of the Storage Lens configuration. Unique within the account and region. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.awsOrg">awsOrg</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | Specifies the AWS Organization for an organization-level Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dataExport">dataExport</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | Specifies where Storage Lens metrics are exported. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.include">include</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>[]</code> | User tags (key-value pairs) to associate with the Storage Lens configuration. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `advancedMetricsCategories`<sup>Required</sup> <a name="advancedMetricsCategories" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.advancedMetricsCategories"></a>

```typescript
public readonly advancedMetricsCategories: string[];
```

- *Type:* string[]

The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#advanced_metrics_categories S3TablesStorageLens#advanced_metrics_categories}

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Indicates whether the Storage Lens configuration is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

##### `storageLensConfigurationId`<sup>Required</sup> <a name="storageLensConfigurationId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.storageLensConfigurationId"></a>

```typescript
public readonly storageLensConfigurationId: string;
```

- *Type:* string

The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_configuration_id S3TablesStorageLens#storage_lens_configuration_id}

---

##### `awsOrg`<sup>Optional</sup> <a name="awsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.awsOrg"></a>

```typescript
public readonly awsOrg: S3TablesStorageLensAwsOrg;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

Specifies the AWS Organization for an organization-level Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#aws_org S3TablesStorageLens#aws_org}

---

##### `dataExport`<sup>Optional</sup> <a name="dataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dataExport"></a>

```typescript
public readonly dataExport: S3TablesStorageLensDataExport;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

Specifies where Storage Lens metrics are exported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#data_export S3TablesStorageLens#data_export}

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.exclude"></a>

```typescript
public readonly exclude: S3TablesStorageLensExclude;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

Specifies a set of table buckets and regions that scope the Storage Lens configuration.

Include and Exclude cannot both be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#exclude S3TablesStorageLens#exclude}

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.include"></a>

```typescript
public readonly include: S3TablesStorageLensInclude;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

Specifies a set of table buckets and regions that scope the Storage Lens configuration.

Include and Exclude cannot both be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#include S3TablesStorageLens#include}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | S3TablesStorageLensTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>[]

User tags (key-value pairs) to associate with the Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#tags S3TablesStorageLens#tags}

---

### S3TablesStorageLensDataExport <a name="S3TablesStorageLensDataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensDataExport: s3TablesStorageLens.S3TablesStorageLensDataExport = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.cloudwatchMetrics">cloudwatchMetrics</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a></code> | Specifies whether Storage Lens metrics are published to CloudWatch. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.s3BucketDestination">s3BucketDestination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a></code> | Specifies the general purpose S3 bucket destination for the Storage Lens metrics export. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.storageLensTableDestination">storageLensTableDestination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a></code> | Specifies whether Storage Lens metrics are exported to S3 Tables in the account. |

---

##### `cloudwatchMetrics`<sup>Optional</sup> <a name="cloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.cloudwatchMetrics"></a>

```typescript
public readonly cloudwatchMetrics: S3TablesStorageLensDataExportCloudwatchMetrics;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

Specifies whether Storage Lens metrics are published to CloudWatch.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#cloudwatch_metrics S3TablesStorageLens#cloudwatch_metrics}

---

##### `s3BucketDestination`<sup>Optional</sup> <a name="s3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.s3BucketDestination"></a>

```typescript
public readonly s3BucketDestination: S3TablesStorageLensDataExportS3BucketDestination;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

Specifies the general purpose S3 bucket destination for the Storage Lens metrics export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#s3_bucket_destination S3TablesStorageLens#s3_bucket_destination}

---

##### `storageLensTableDestination`<sup>Optional</sup> <a name="storageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.storageLensTableDestination"></a>

```typescript
public readonly storageLensTableDestination: S3TablesStorageLensDataExportStorageLensTableDestination;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

Specifies whether Storage Lens metrics are exported to S3 Tables in the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_table_destination S3TablesStorageLens#storage_lens_table_destination}

---

### S3TablesStorageLensDataExportCloudwatchMetrics <a name="S3TablesStorageLensDataExportCloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensDataExportCloudwatchMetrics: s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Indicates whether CloudWatch publishing is enabled. |

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Indicates whether CloudWatch publishing is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

### S3TablesStorageLensDataExportS3BucketDestination <a name="S3TablesStorageLensDataExportS3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensDataExportS3BucketDestination: s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.accountId">accountId</a></code> | <code>string</code> | The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.arn">arn</a></code> | <code>string</code> | The ARN of the destination bucket. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | Specifies encryption settings for an export destination. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.format">format</a></code> | <code>string</code> | The export format. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.outputSchemaVersion">outputSchemaVersion</a></code> | <code>string</code> | The schema version of the export file. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.prefix">prefix</a></code> | <code>string</code> | The prefix under which the export is written. |

---

##### `accountId`<sup>Optional</sup> <a name="accountId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.accountId"></a>

```typescript
public readonly accountId: string;
```

- *Type:* string

The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#account_id S3TablesStorageLens#account_id}

---

##### `arn`<sup>Optional</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

The ARN of the destination bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.encryption"></a>

```typescript
public readonly encryption: S3TablesStorageLensDataExportS3BucketDestinationEncryption;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

Specifies encryption settings for an export destination.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}

---

##### `format`<sup>Optional</sup> <a name="format" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.format"></a>

```typescript
public readonly format: string;
```

- *Type:* string

The export format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#format S3TablesStorageLens#format}

---

##### `outputSchemaVersion`<sup>Optional</sup> <a name="outputSchemaVersion" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.outputSchemaVersion"></a>

```typescript
public readonly outputSchemaVersion: string;
```

- *Type:* string

The schema version of the export file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#output_schema_version S3TablesStorageLens#output_schema_version}

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.prefix"></a>

```typescript
public readonly prefix: string;
```

- *Type:* string

The prefix under which the export is written.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#prefix S3TablesStorageLens#prefix}

---

### S3TablesStorageLensDataExportS3BucketDestinationEncryption <a name="S3TablesStorageLensDataExportS3BucketDestinationEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensDataExportS3BucketDestinationEncryption: s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.kmsKeyArn">kmsKeyArn</a></code> | <code>string</code> | ARN of the KMS key to use for encryption. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.sseAlgorithm">sseAlgorithm</a></code> | <code>string</code> | Server-side encryption algorithm. |

---

##### `kmsKeyArn`<sup>Optional</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.kmsKeyArn"></a>

```typescript
public readonly kmsKeyArn: string;
```

- *Type:* string

ARN of the KMS key to use for encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}

---

##### `sseAlgorithm`<sup>Optional</sup> <a name="sseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.sseAlgorithm"></a>

```typescript
public readonly sseAlgorithm: string;
```

- *Type:* string

Server-side encryption algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}

---

### S3TablesStorageLensDataExportStorageLensTableDestination <a name="S3TablesStorageLensDataExportStorageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensDataExportStorageLensTableDestination: s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | Specifies encryption settings for an export destination. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Indicates whether the S3 Tables export is enabled. |

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.encryption"></a>

```typescript
public readonly encryption: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

Specifies encryption settings for an export destination.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Indicates whether the S3 Tables export is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

### S3TablesStorageLensDataExportStorageLensTableDestinationEncryption <a name="S3TablesStorageLensDataExportStorageLensTableDestinationEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensDataExportStorageLensTableDestinationEncryption: s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.kmsKeyArn">kmsKeyArn</a></code> | <code>string</code> | ARN of the KMS key to use for encryption. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.sseAlgorithm">sseAlgorithm</a></code> | <code>string</code> | Server-side encryption algorithm. |

---

##### `kmsKeyArn`<sup>Optional</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.kmsKeyArn"></a>

```typescript
public readonly kmsKeyArn: string;
```

- *Type:* string

ARN of the KMS key to use for encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}

---

##### `sseAlgorithm`<sup>Optional</sup> <a name="sseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.sseAlgorithm"></a>

```typescript
public readonly sseAlgorithm: string;
```

- *Type:* string

Server-side encryption algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}

---

### S3TablesStorageLensExclude <a name="S3TablesStorageLensExclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensExclude: s3TablesStorageLens.S3TablesStorageLensExclude = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.regions">regions</a></code> | <code>string[]</code> | The list of AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.tableBuckets">tableBuckets</a></code> | <code>string[]</code> | The list of table bucket ARNs. |

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.regions"></a>

```typescript
public readonly regions: string[];
```

- *Type:* string[]

The list of AWS Regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}

---

##### `tableBuckets`<sup>Optional</sup> <a name="tableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.tableBuckets"></a>

```typescript
public readonly tableBuckets: string[];
```

- *Type:* string[]

The list of table bucket ARNs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}

---

### S3TablesStorageLensInclude <a name="S3TablesStorageLensInclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensInclude: s3TablesStorageLens.S3TablesStorageLensInclude = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.regions">regions</a></code> | <code>string[]</code> | The list of AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.tableBuckets">tableBuckets</a></code> | <code>string[]</code> | The list of table bucket ARNs. |

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.regions"></a>

```typescript
public readonly regions: string[];
```

- *Type:* string[]

The list of AWS Regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}

---

##### `tableBuckets`<sup>Optional</sup> <a name="tableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.tableBuckets"></a>

```typescript
public readonly tableBuckets: string[];
```

- *Type:* string[]

The list of table bucket ARNs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}

---

### S3TablesStorageLensTags <a name="S3TablesStorageLensTags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

const s3TablesStorageLensTags: s3TablesStorageLens.S3TablesStorageLensTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.key">key</a></code> | <code>string</code> | Tag key must be between 1 to 128 characters in length. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.value">value</a></code> | <code>string</code> | Tag value must be between 0 to 256 characters in length. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Tag key must be between 1 to 128 characters in length.

Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Tag value must be between 0 to 256 characters in length.

Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and

---

## Classes <a name="Classes" id="Classes"></a>

### S3TablesStorageLensAwsOrgOutputReference <a name="S3TablesStorageLensAwsOrgOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resetArn">resetArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetArn` <a name="resetArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resetArn"></a>

```typescript
public resetArn(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arnInput">arnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `arnInput`<sup>Optional</sup> <a name="arnInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arnInput"></a>

```typescript
public readonly arnInput: string;
```

- *Type:* string

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensAwsOrg;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

---


### S3TablesStorageLensDataExportCloudwatchMetricsOutputReference <a name="S3TablesStorageLensDataExportCloudwatchMetricsOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensDataExportCloudwatchMetrics;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

---


### S3TablesStorageLensDataExportOutputReference <a name="S3TablesStorageLensDataExportOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putCloudwatchMetrics">putCloudwatchMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination">putS3BucketDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination">putStorageLensTableDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetCloudwatchMetrics">resetCloudwatchMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetS3BucketDestination">resetS3BucketDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetStorageLensTableDestination">resetStorageLensTableDestination</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchMetrics` <a name="putCloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putCloudwatchMetrics"></a>

```typescript
public putCloudwatchMetrics(value: S3TablesStorageLensDataExportCloudwatchMetrics): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putCloudwatchMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

---

##### `putS3BucketDestination` <a name="putS3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination"></a>

```typescript
public putS3BucketDestination(value: S3TablesStorageLensDataExportS3BucketDestination): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

---

##### `putStorageLensTableDestination` <a name="putStorageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination"></a>

```typescript
public putStorageLensTableDestination(value: S3TablesStorageLensDataExportStorageLensTableDestination): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

---

##### `resetCloudwatchMetrics` <a name="resetCloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetCloudwatchMetrics"></a>

```typescript
public resetCloudwatchMetrics(): void
```

##### `resetS3BucketDestination` <a name="resetS3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetS3BucketDestination"></a>

```typescript
public resetS3BucketDestination(): void
```

##### `resetStorageLensTableDestination` <a name="resetStorageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetStorageLensTableDestination"></a>

```typescript
public resetStorageLensTableDestination(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetrics">cloudwatchMetrics</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference">S3TablesStorageLensDataExportCloudwatchMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestination">s3BucketDestination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference">S3TablesStorageLensDataExportS3BucketDestinationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestination">storageLensTableDestination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetricsInput">cloudwatchMetricsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestinationInput">s3BucketDestinationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestinationInput">storageLensTableDestinationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cloudwatchMetrics`<sup>Required</sup> <a name="cloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetrics"></a>

```typescript
public readonly cloudwatchMetrics: S3TablesStorageLensDataExportCloudwatchMetricsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference">S3TablesStorageLensDataExportCloudwatchMetricsOutputReference</a>

---

##### `s3BucketDestination`<sup>Required</sup> <a name="s3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestination"></a>

```typescript
public readonly s3BucketDestination: S3TablesStorageLensDataExportS3BucketDestinationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference">S3TablesStorageLensDataExportS3BucketDestinationOutputReference</a>

---

##### `storageLensTableDestination`<sup>Required</sup> <a name="storageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestination"></a>

```typescript
public readonly storageLensTableDestination: S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference</a>

---

##### `cloudwatchMetricsInput`<sup>Optional</sup> <a name="cloudwatchMetricsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetricsInput"></a>

```typescript
public readonly cloudwatchMetricsInput: IResolvable | S3TablesStorageLensDataExportCloudwatchMetrics;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

---

##### `s3BucketDestinationInput`<sup>Optional</sup> <a name="s3BucketDestinationInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestinationInput"></a>

```typescript
public readonly s3BucketDestinationInput: IResolvable | S3TablesStorageLensDataExportS3BucketDestination;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

---

##### `storageLensTableDestinationInput`<sup>Optional</sup> <a name="storageLensTableDestinationInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestinationInput"></a>

```typescript
public readonly storageLensTableDestinationInput: IResolvable | S3TablesStorageLensDataExportStorageLensTableDestination;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensDataExport;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

---


### S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference <a name="S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetKmsKeyArn">resetKmsKeyArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetSseAlgorithm">resetSseAlgorithm</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKmsKeyArn` <a name="resetKmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetKmsKeyArn"></a>

```typescript
public resetKmsKeyArn(): void
```

##### `resetSseAlgorithm` <a name="resetSseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetSseAlgorithm"></a>

```typescript
public resetSseAlgorithm(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArnInput">kmsKeyArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithmInput">sseAlgorithmInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArn">kmsKeyArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithm">sseAlgorithm</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `kmsKeyArnInput`<sup>Optional</sup> <a name="kmsKeyArnInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArnInput"></a>

```typescript
public readonly kmsKeyArnInput: string;
```

- *Type:* string

---

##### `sseAlgorithmInput`<sup>Optional</sup> <a name="sseAlgorithmInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithmInput"></a>

```typescript
public readonly sseAlgorithmInput: string;
```

- *Type:* string

---

##### `kmsKeyArn`<sup>Required</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArn"></a>

```typescript
public readonly kmsKeyArn: string;
```

- *Type:* string

---

##### `sseAlgorithm`<sup>Required</sup> <a name="sseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithm"></a>

```typescript
public readonly sseAlgorithm: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensDataExportS3BucketDestinationEncryption;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

---


### S3TablesStorageLensDataExportS3BucketDestinationOutputReference <a name="S3TablesStorageLensDataExportS3BucketDestinationOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption">putEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetAccountId">resetAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetArn">resetArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetEncryption">resetEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetFormat">resetFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetOutputSchemaVersion">resetOutputSchemaVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetPrefix">resetPrefix</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putEncryption` <a name="putEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption"></a>

```typescript
public putEncryption(value: S3TablesStorageLensDataExportS3BucketDestinationEncryption): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

---

##### `resetAccountId` <a name="resetAccountId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetAccountId"></a>

```typescript
public resetAccountId(): void
```

##### `resetArn` <a name="resetArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetArn"></a>

```typescript
public resetArn(): void
```

##### `resetEncryption` <a name="resetEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetEncryption"></a>

```typescript
public resetEncryption(): void
```

##### `resetFormat` <a name="resetFormat" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetFormat"></a>

```typescript
public resetFormat(): void
```

##### `resetOutputSchemaVersion` <a name="resetOutputSchemaVersion" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetOutputSchemaVersion"></a>

```typescript
public resetOutputSchemaVersion(): void
```

##### `resetPrefix` <a name="resetPrefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetPrefix"></a>

```typescript
public resetPrefix(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference">S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountIdInput">accountIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arnInput">arnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryptionInput">encryptionInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.formatInput">formatInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersionInput">outputSchemaVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefixInput">prefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountId">accountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.format">format</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersion">outputSchemaVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefix">prefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryption"></a>

```typescript
public readonly encryption: S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference">S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference</a>

---

##### `accountIdInput`<sup>Optional</sup> <a name="accountIdInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountIdInput"></a>

```typescript
public readonly accountIdInput: string;
```

- *Type:* string

---

##### `arnInput`<sup>Optional</sup> <a name="arnInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arnInput"></a>

```typescript
public readonly arnInput: string;
```

- *Type:* string

---

##### `encryptionInput`<sup>Optional</sup> <a name="encryptionInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryptionInput"></a>

```typescript
public readonly encryptionInput: IResolvable | S3TablesStorageLensDataExportS3BucketDestinationEncryption;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

---

##### `formatInput`<sup>Optional</sup> <a name="formatInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.formatInput"></a>

```typescript
public readonly formatInput: string;
```

- *Type:* string

---

##### `outputSchemaVersionInput`<sup>Optional</sup> <a name="outputSchemaVersionInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersionInput"></a>

```typescript
public readonly outputSchemaVersionInput: string;
```

- *Type:* string

---

##### `prefixInput`<sup>Optional</sup> <a name="prefixInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefixInput"></a>

```typescript
public readonly prefixInput: string;
```

- *Type:* string

---

##### `accountId`<sup>Required</sup> <a name="accountId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountId"></a>

```typescript
public readonly accountId: string;
```

- *Type:* string

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `format`<sup>Required</sup> <a name="format" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.format"></a>

```typescript
public readonly format: string;
```

- *Type:* string

---

##### `outputSchemaVersion`<sup>Required</sup> <a name="outputSchemaVersion" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersion"></a>

```typescript
public readonly outputSchemaVersion: string;
```

- *Type:* string

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefix"></a>

```typescript
public readonly prefix: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensDataExportS3BucketDestination;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

---


### S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference <a name="S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetKmsKeyArn">resetKmsKeyArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetSseAlgorithm">resetSseAlgorithm</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKmsKeyArn` <a name="resetKmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetKmsKeyArn"></a>

```typescript
public resetKmsKeyArn(): void
```

##### `resetSseAlgorithm` <a name="resetSseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetSseAlgorithm"></a>

```typescript
public resetSseAlgorithm(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArnInput">kmsKeyArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithmInput">sseAlgorithmInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArn">kmsKeyArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithm">sseAlgorithm</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `kmsKeyArnInput`<sup>Optional</sup> <a name="kmsKeyArnInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArnInput"></a>

```typescript
public readonly kmsKeyArnInput: string;
```

- *Type:* string

---

##### `sseAlgorithmInput`<sup>Optional</sup> <a name="sseAlgorithmInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithmInput"></a>

```typescript
public readonly sseAlgorithmInput: string;
```

- *Type:* string

---

##### `kmsKeyArn`<sup>Required</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArn"></a>

```typescript
public readonly kmsKeyArn: string;
```

- *Type:* string

---

##### `sseAlgorithm`<sup>Required</sup> <a name="sseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithm"></a>

```typescript
public readonly sseAlgorithm: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensDataExportStorageLensTableDestinationEncryption;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

---


### S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference <a name="S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption">putEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetEncryption">resetEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putEncryption` <a name="putEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption"></a>

```typescript
public putEncryption(value: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

---

##### `resetEncryption` <a name="resetEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetEncryption"></a>

```typescript
public resetEncryption(): void
```

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryptionInput">encryptionInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryption"></a>

```typescript
public readonly encryption: S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference</a>

---

##### `encryptionInput`<sup>Optional</sup> <a name="encryptionInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryptionInput"></a>

```typescript
public readonly encryptionInput: IResolvable | S3TablesStorageLensDataExportStorageLensTableDestinationEncryption;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensDataExportStorageLensTableDestination;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

---


### S3TablesStorageLensExcludeOutputReference <a name="S3TablesStorageLensExcludeOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetRegions">resetRegions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetTableBuckets">resetTableBuckets</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRegions` <a name="resetRegions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetRegions"></a>

```typescript
public resetRegions(): void
```

##### `resetTableBuckets` <a name="resetTableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetTableBuckets"></a>

```typescript
public resetTableBuckets(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regionsInput">regionsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBucketsInput">tableBucketsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regions">regions</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBuckets">tableBuckets</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `regionsInput`<sup>Optional</sup> <a name="regionsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regionsInput"></a>

```typescript
public readonly regionsInput: string[];
```

- *Type:* string[]

---

##### `tableBucketsInput`<sup>Optional</sup> <a name="tableBucketsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBucketsInput"></a>

```typescript
public readonly tableBucketsInput: string[];
```

- *Type:* string[]

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regions"></a>

```typescript
public readonly regions: string[];
```

- *Type:* string[]

---

##### `tableBuckets`<sup>Required</sup> <a name="tableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBuckets"></a>

```typescript
public readonly tableBuckets: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensExclude;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

---


### S3TablesStorageLensIncludeOutputReference <a name="S3TablesStorageLensIncludeOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetRegions">resetRegions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetTableBuckets">resetTableBuckets</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRegions` <a name="resetRegions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetRegions"></a>

```typescript
public resetRegions(): void
```

##### `resetTableBuckets` <a name="resetTableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetTableBuckets"></a>

```typescript
public resetTableBuckets(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regionsInput">regionsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBucketsInput">tableBucketsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regions">regions</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBuckets">tableBuckets</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `regionsInput`<sup>Optional</sup> <a name="regionsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regionsInput"></a>

```typescript
public readonly regionsInput: string[];
```

- *Type:* string[]

---

##### `tableBucketsInput`<sup>Optional</sup> <a name="tableBucketsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBucketsInput"></a>

```typescript
public readonly tableBucketsInput: string[];
```

- *Type:* string[]

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regions"></a>

```typescript
public readonly regions: string[];
```

- *Type:* string[]

---

##### `tableBuckets`<sup>Required</sup> <a name="tableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBuckets"></a>

```typescript
public readonly tableBuckets: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensInclude;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

---


### S3TablesStorageLensTagsList <a name="S3TablesStorageLensTagsList" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.get"></a>

```typescript
public get(index: number): S3TablesStorageLensTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>[]

---


### S3TablesStorageLensTagsOutputReference <a name="S3TablesStorageLensTagsOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer"></a>

```typescript
import { s3TablesStorageLens } from '@cdktn/provider-awscc'

new s3TablesStorageLens.S3TablesStorageLensTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | S3TablesStorageLensTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>

---



