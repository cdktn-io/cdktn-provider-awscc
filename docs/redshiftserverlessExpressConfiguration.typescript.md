# `redshiftserverlessExpressConfiguration` Submodule <a name="`redshiftserverlessExpressConfiguration` Submodule" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### RedshiftserverlessExpressConfiguration <a name="RedshiftserverlessExpressConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration | awscc_redshiftserverless_express_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration(scope: Construct, id: string, config?: RedshiftserverlessExpressConfigurationConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig">RedshiftserverlessExpressConfigurationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig">RedshiftserverlessExpressConfigurationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putConfigParameters">putConfigParameters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration">putLoggingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetConfigParameters">resetConfigParameters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetLoggingConfiguration">resetLoggingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetMaxCapacity">resetMaxCapacity</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putConfigParameters` <a name="putConfigParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putConfigParameters"></a>

```typescript
public putConfigParameters(value: IResolvable | RedshiftserverlessExpressConfigurationConfigParameters[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putConfigParameters.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>[]

---

##### `putLoggingConfiguration` <a name="putLoggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration"></a>

```typescript
public putLoggingConfiguration(value: RedshiftserverlessExpressConfigurationLoggingConfiguration): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---

##### `resetConfigParameters` <a name="resetConfigParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetConfigParameters"></a>

```typescript
public resetConfigParameters(): void
```

##### `resetLoggingConfiguration` <a name="resetLoggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetLoggingConfiguration"></a>

```typescript
public resetLoggingConfiguration(): void
```

##### `resetMaxCapacity` <a name="resetMaxCapacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetMaxCapacity"></a>

```typescript
public resetMaxCapacity(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a RedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isConstruct"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a RedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the RedshiftserverlessExpressConfiguration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing RedshiftserverlessExpressConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the RedshiftserverlessExpressConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParameters">configParameters</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList">RedshiftserverlessExpressConfigurationConfigParametersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dbName">dbName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.endpoint">endpoint</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference">RedshiftserverlessExpressConfigurationEndpointOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfiguration">loggingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupArn">workgroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupName">workgroupName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParametersInput">configParametersInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfigurationInput">loggingConfigurationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacityInput">maxCapacityInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacity">maxCapacity</a></code> | <code>number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `configParameters`<sup>Required</sup> <a name="configParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParameters"></a>

```typescript
public readonly configParameters: RedshiftserverlessExpressConfigurationConfigParametersList;
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList">RedshiftserverlessExpressConfigurationConfigParametersList</a>

---

##### `dbName`<sup>Required</sup> <a name="dbName" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dbName"></a>

```typescript
public readonly dbName: string;
```

- *Type:* string

---

##### `endpoint`<sup>Required</sup> <a name="endpoint" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.endpoint"></a>

```typescript
public readonly endpoint: RedshiftserverlessExpressConfigurationEndpointOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference">RedshiftserverlessExpressConfigurationEndpointOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `loggingConfiguration`<sup>Required</sup> <a name="loggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfiguration"></a>

```typescript
public readonly loggingConfiguration: RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a>

---

##### `workgroupArn`<sup>Required</sup> <a name="workgroupArn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupArn"></a>

```typescript
public readonly workgroupArn: string;
```

- *Type:* string

---

##### `workgroupName`<sup>Required</sup> <a name="workgroupName" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupName"></a>

```typescript
public readonly workgroupName: string;
```

- *Type:* string

---

##### `configParametersInput`<sup>Optional</sup> <a name="configParametersInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParametersInput"></a>

```typescript
public readonly configParametersInput: IResolvable | RedshiftserverlessExpressConfigurationConfigParameters[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>[]

---

##### `loggingConfigurationInput`<sup>Optional</sup> <a name="loggingConfigurationInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfigurationInput"></a>

```typescript
public readonly loggingConfigurationInput: IResolvable | RedshiftserverlessExpressConfigurationLoggingConfiguration;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---

##### `maxCapacityInput`<sup>Optional</sup> <a name="maxCapacityInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacityInput"></a>

```typescript
public readonly maxCapacityInput: number;
```

- *Type:* number

---

##### `maxCapacity`<sup>Required</sup> <a name="maxCapacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacity"></a>

```typescript
public readonly maxCapacity: number;
```

- *Type:* number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### RedshiftserverlessExpressConfigurationConfig <a name="RedshiftserverlessExpressConfigurationConfig" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const redshiftserverlessExpressConfigurationConfig: redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.configParameters">configParameters</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>[]</code> | An array of parameters to set for advanced control over a database. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.loggingConfiguration">loggingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.maxCapacity">maxCapacity</a></code> | <code>number</code> | The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `configParameters`<sup>Optional</sup> <a name="configParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.configParameters"></a>

```typescript
public readonly configParameters: IResolvable | RedshiftserverlessExpressConfigurationConfigParameters[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>[]

An array of parameters to set for advanced control over a database.

The options are auto_mv, datestyle, enable_case_sensitive_identifier, enable_large_strings_opt_in, enable_user_activity_logging, query_group, search_path, use_fips_ssl, and the query monitoring metrics max_io_skew, max_join_row_count, max_nested_loop_join_row_count, max_query_blocks_read, max_query_execution_time, max_query_queue_time, max_query_temp_blocks_to_disk, max_return_row_count, and max_scan_row_count. Parameters you haven't set are returned with their default values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#config_parameters | RedshiftserverlessExpressConfiguration#config_parameters}

---

##### `loggingConfiguration`<sup>Optional</sup> <a name="loggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.loggingConfiguration"></a>

```typescript
public readonly loggingConfiguration: RedshiftserverlessExpressConfigurationLoggingConfiguration;
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#logging_configuration | RedshiftserverlessExpressConfiguration#logging_configuration}

---

##### `maxCapacity`<sup>Optional</sup> <a name="maxCapacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.maxCapacity"></a>

```typescript
public readonly maxCapacity: number;
```

- *Type:* number

The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs).

To remove a previously set maximum capacity, specify -1. Not returned when no maximum capacity is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#max_capacity | RedshiftserverlessExpressConfiguration#max_capacity}

---

### RedshiftserverlessExpressConfigurationConfigParameters <a name="RedshiftserverlessExpressConfigurationConfigParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const redshiftserverlessExpressConfigurationConfigParameters: redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterKey">parameterKey</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_key \| RedshiftserverlessExpressConfiguration#parameter_key}. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterValue">parameterValue</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_value \| RedshiftserverlessExpressConfiguration#parameter_value}. |

---

##### `parameterKey`<sup>Optional</sup> <a name="parameterKey" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterKey"></a>

```typescript
public readonly parameterKey: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_key | RedshiftserverlessExpressConfiguration#parameter_key}.

---

##### `parameterValue`<sup>Optional</sup> <a name="parameterValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterValue"></a>

```typescript
public readonly parameterValue: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_value | RedshiftserverlessExpressConfiguration#parameter_value}.

---

### RedshiftserverlessExpressConfigurationEndpoint <a name="RedshiftserverlessExpressConfigurationEndpoint" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const redshiftserverlessExpressConfigurationEndpoint: redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint = { ... }
```


### RedshiftserverlessExpressConfigurationLoggingConfiguration <a name="RedshiftserverlessExpressConfigurationLoggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const redshiftserverlessExpressConfigurationLoggingConfiguration: redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logDestinationType">logDestinationType</a></code> | <code>string</code> | The destination type for log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logExports">logExports</a></code> | <code>string[]</code> | The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableAction">s3TableAction</a></code> | <code>string</code> | Whether to enable or disable S3 Tables log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableGranularity">s3TableGranularity</a></code> | <code>string</code> | The scope for S3 Tables publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableKmsKeyId">s3TableKmsKeyId</a></code> | <code>string</code> | The KMS key used to encrypt the published S3 Tables. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableNames">s3TableNames</a></code> | <code>string[]</code> | The system tables (or "all") to publish to S3 Tables. |

---

##### `logDestinationType`<sup>Optional</sup> <a name="logDestinationType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logDestinationType"></a>

```typescript
public readonly logDestinationType: string;
```

- *Type:* string

The destination type for log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_destination_type | RedshiftserverlessExpressConfiguration#log_destination_type}

---

##### `logExports`<sup>Optional</sup> <a name="logExports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logExports"></a>

```typescript
public readonly logExports: string[];
```

- *Type:* string[]

The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_exports | RedshiftserverlessExpressConfiguration#log_exports}

---

##### `s3TableAction`<sup>Optional</sup> <a name="s3TableAction" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableAction"></a>

```typescript
public readonly s3TableAction: string;
```

- *Type:* string

Whether to enable or disable S3 Tables log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_action | RedshiftserverlessExpressConfiguration#s3_table_action}

---

##### `s3TableGranularity`<sup>Optional</sup> <a name="s3TableGranularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableGranularity"></a>

```typescript
public readonly s3TableGranularity: string;
```

- *Type:* string

The scope for S3 Tables publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_granularity | RedshiftserverlessExpressConfiguration#s3_table_granularity}

---

##### `s3TableKmsKeyId`<sup>Optional</sup> <a name="s3TableKmsKeyId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableKmsKeyId"></a>

```typescript
public readonly s3TableKmsKeyId: string;
```

- *Type:* string

The KMS key used to encrypt the published S3 Tables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_kms_key_id | RedshiftserverlessExpressConfiguration#s3_table_kms_key_id}

---

##### `s3TableNames`<sup>Optional</sup> <a name="s3TableNames" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableNames"></a>

```typescript
public readonly s3TableNames: string[];
```

- *Type:* string[]

The system tables (or "all") to publish to S3 Tables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_names | RedshiftserverlessExpressConfiguration#s3_table_names}

---

### RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus <a name="RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const redshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus: redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### RedshiftserverlessExpressConfigurationConfigParametersList <a name="RedshiftserverlessExpressConfigurationConfigParametersList" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.get"></a>

```typescript
public get(index: number): RedshiftserverlessExpressConfigurationConfigParametersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | RedshiftserverlessExpressConfigurationConfigParameters[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>[]

---


### RedshiftserverlessExpressConfigurationConfigParametersOutputReference <a name="RedshiftserverlessExpressConfigurationConfigParametersOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterKey">resetParameterKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterValue">resetParameterValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetParameterKey` <a name="resetParameterKey" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterKey"></a>

```typescript
public resetParameterKey(): void
```

##### `resetParameterValue` <a name="resetParameterValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterValue"></a>

```typescript
public resetParameterValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKeyInput">parameterKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValueInput">parameterValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey">parameterKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue">parameterValue</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `parameterKeyInput`<sup>Optional</sup> <a name="parameterKeyInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKeyInput"></a>

```typescript
public readonly parameterKeyInput: string;
```

- *Type:* string

---

##### `parameterValueInput`<sup>Optional</sup> <a name="parameterValueInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValueInput"></a>

```typescript
public readonly parameterValueInput: string;
```

- *Type:* string

---

##### `parameterKey`<sup>Required</sup> <a name="parameterKey" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey"></a>

```typescript
public readonly parameterKey: string;
```

- *Type:* string

---

##### `parameterValue`<sup>Required</sup> <a name="parameterValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue"></a>

```typescript
public readonly parameterValue: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | RedshiftserverlessExpressConfigurationConfigParameters;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>

---


### RedshiftserverlessExpressConfigurationEndpointOutputReference <a name="RedshiftserverlessExpressConfigurationEndpointOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.address">address</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.port">port</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint">RedshiftserverlessExpressConfigurationEndpoint</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `address`<sup>Required</sup> <a name="address" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.address"></a>

```typescript
public readonly address: string;
```

- *Type:* string

---

##### `port`<sup>Required</sup> <a name="port" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.port"></a>

```typescript
public readonly port: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: RedshiftserverlessExpressConfigurationEndpoint;
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint">RedshiftserverlessExpressConfigurationEndpoint</a>

---


### RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference <a name="RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogDestinationType">resetLogDestinationType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogExports">resetLogExports</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableAction">resetS3TableAction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableGranularity">resetS3TableGranularity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableKmsKeyId">resetS3TableKmsKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableNames">resetS3TableNames</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLogDestinationType` <a name="resetLogDestinationType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogDestinationType"></a>

```typescript
public resetLogDestinationType(): void
```

##### `resetLogExports` <a name="resetLogExports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogExports"></a>

```typescript
public resetLogExports(): void
```

##### `resetS3TableAction` <a name="resetS3TableAction" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableAction"></a>

```typescript
public resetS3TableAction(): void
```

##### `resetS3TableGranularity` <a name="resetS3TableGranularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableGranularity"></a>

```typescript
public resetS3TableGranularity(): void
```

##### `resetS3TableKmsKeyId` <a name="resetS3TableKmsKeyId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableKmsKeyId"></a>

```typescript
public resetS3TableKmsKeyId(): void
```

##### `resetS3TableNames` <a name="resetS3TableNames" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableNames"></a>

```typescript
public resetS3TableNames(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus">s3TablePublishStatus</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationTypeInput">logDestinationTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExportsInput">logExportsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableActionInput">s3TableActionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularityInput">s3TableGranularityInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyIdInput">s3TableKmsKeyIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNamesInput">s3TableNamesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType">logDestinationType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports">logExports</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction">s3TableAction</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity">s3TableGranularity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId">s3TableKmsKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames">s3TableNames</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `s3TablePublishStatus`<sup>Required</sup> <a name="s3TablePublishStatus" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus"></a>

```typescript
public readonly s3TablePublishStatus: RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a>

---

##### `logDestinationTypeInput`<sup>Optional</sup> <a name="logDestinationTypeInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationTypeInput"></a>

```typescript
public readonly logDestinationTypeInput: string;
```

- *Type:* string

---

##### `logExportsInput`<sup>Optional</sup> <a name="logExportsInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExportsInput"></a>

```typescript
public readonly logExportsInput: string[];
```

- *Type:* string[]

---

##### `s3TableActionInput`<sup>Optional</sup> <a name="s3TableActionInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableActionInput"></a>

```typescript
public readonly s3TableActionInput: string;
```

- *Type:* string

---

##### `s3TableGranularityInput`<sup>Optional</sup> <a name="s3TableGranularityInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularityInput"></a>

```typescript
public readonly s3TableGranularityInput: string;
```

- *Type:* string

---

##### `s3TableKmsKeyIdInput`<sup>Optional</sup> <a name="s3TableKmsKeyIdInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyIdInput"></a>

```typescript
public readonly s3TableKmsKeyIdInput: string;
```

- *Type:* string

---

##### `s3TableNamesInput`<sup>Optional</sup> <a name="s3TableNamesInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNamesInput"></a>

```typescript
public readonly s3TableNamesInput: string[];
```

- *Type:* string[]

---

##### `logDestinationType`<sup>Required</sup> <a name="logDestinationType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType"></a>

```typescript
public readonly logDestinationType: string;
```

- *Type:* string

---

##### `logExports`<sup>Required</sup> <a name="logExports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports"></a>

```typescript
public readonly logExports: string[];
```

- *Type:* string[]

---

##### `s3TableAction`<sup>Required</sup> <a name="s3TableAction" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction"></a>

```typescript
public readonly s3TableAction: string;
```

- *Type:* string

---

##### `s3TableGranularity`<sup>Required</sup> <a name="s3TableGranularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity"></a>

```typescript
public readonly s3TableGranularity: string;
```

- *Type:* string

---

##### `s3TableKmsKeyId`<sup>Required</sup> <a name="s3TableKmsKeyId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId"></a>

```typescript
public readonly s3TableKmsKeyId: string;
```

- *Type:* string

---

##### `s3TableNames`<sup>Required</sup> <a name="s3TableNames" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames"></a>

```typescript
public readonly s3TableNames: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | RedshiftserverlessExpressConfigurationLoggingConfiguration;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---


### RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference <a name="RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer"></a>

```typescript
import { redshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll">enabledAll</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes">lastIngestionTimes</a></code> | <code>cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace">s3TableNamespace</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables">s3Tables</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enabledAll`<sup>Required</sup> <a name="enabledAll" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll"></a>

```typescript
public readonly enabledAll: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `lastIngestionTimes`<sup>Required</sup> <a name="lastIngestionTimes" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes"></a>

```typescript
public readonly lastIngestionTimes: StringMap;
```

- *Type:* cdktn.StringMap

---

##### `s3TableNamespace`<sup>Required</sup> <a name="s3TableNamespace" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace"></a>

```typescript
public readonly s3TableNamespace: string;
```

- *Type:* string

---

##### `s3Tables`<sup>Required</sup> <a name="s3Tables" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables"></a>

```typescript
public readonly s3Tables: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus;
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a>

---



