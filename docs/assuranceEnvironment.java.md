# `assuranceEnvironment` Submodule <a name="`assuranceEnvironment` Submodule" id="@cdktn/provider-awscc.assuranceEnvironment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AssuranceEnvironment <a name="AssuranceEnvironment" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment | awscc_assurance_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironment;

AssuranceEnvironment.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .environmentName(java.lang.String)
//  .description(java.lang.String)
//  .domainPrefix(java.lang.String)
//  .environmentScope(java.lang.String)
//  .identityStore(AssuranceEnvironmentIdentityStore)
//  .kmsKeyArn(java.lang.String)
//  .operatorRole(java.lang.String)
//  .organizationalUnitIds(java.util.List<java.lang.String>)
//  .regions(java.util.List<java.lang.String>)
//  .tags(IResolvable|java.util.List<AssuranceEnvironmentTags>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.environmentName">environmentName</a></code> | <code>java.lang.String</code> | The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.description">description</a></code> | <code>java.lang.String</code> | Human-readable description of the environment. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.domainPrefix">domainPrefix</a></code> | <code>java.lang.String</code> | Domain prefix for the environment portal URL. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.environmentScope">environmentScope</a></code> | <code>java.lang.String</code> | The set of AWS accounts the environment evaluates. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.identityStore">identityStore</a></code> | <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a></code> | Identity store configuration for the environment. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.kmsKeyArn">kmsKeyArn</a></code> | <code>java.lang.String</code> | ARN of a customer-managed KMS key for evidence encryption. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.operatorRole">operatorRole</a></code> | <code>java.lang.String</code> | ARN of the IAM operator role used by AWS Assurance. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.organizationalUnitIds">organizationalUnitIds</a></code> | <code>java.util.List<java.lang.String></code> | Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | List of AWS regions in scope for evaluation. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>></code> | The tags associated with the environment. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.environmentName"></a>

- *Type:* java.lang.String

The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#environment_name | AssuranceEnvironment#environment_name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.description"></a>

- *Type:* java.lang.String

Human-readable description of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#description | AssuranceEnvironment#description}

---

##### `domainPrefix`<sup>Optional</sup> <a name="domainPrefix" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.domainPrefix"></a>

- *Type:* java.lang.String

Domain prefix for the environment portal URL.

Must start with a lowercase letter, contain only lowercase letters, digits, and hyphens, and end with a lowercase letter or digit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#domain_prefix | AssuranceEnvironment#domain_prefix}

---

##### `environmentScope`<sup>Optional</sup> <a name="environmentScope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.environmentScope"></a>

- *Type:* java.lang.String

The set of AWS accounts the environment evaluates.

ORGANIZATION evaluates the member accounts of the caller's AWS Organization and is created in the organization's management account; SINGLE_ACCOUNT evaluates only the caller's account. Defaults to SINGLE_ACCOUNT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#environment_scope | AssuranceEnvironment#environment_scope}

---

##### `identityStore`<sup>Optional</sup> <a name="identityStore" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.identityStore"></a>

- *Type:* <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a>

Identity store configuration for the environment.

AWS Assurance creates and manages the IAM Identity Center application on the customer's behalf.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#identity_store | AssuranceEnvironment#identity_store}

---

##### `kmsKeyArn`<sup>Optional</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.kmsKeyArn"></a>

- *Type:* java.lang.String

ARN of a customer-managed KMS key for evidence encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#kms_key_arn | AssuranceEnvironment#kms_key_arn}

---

##### `operatorRole`<sup>Optional</sup> <a name="operatorRole" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.operatorRole"></a>

- *Type:* java.lang.String

ARN of the IAM operator role used by AWS Assurance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#operator_role | AssuranceEnvironment#operator_role}

---

##### `organizationalUnitIds`<sup>Optional</sup> <a name="organizationalUnitIds" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.organizationalUnitIds"></a>

- *Type:* java.util.List<java.lang.String>

Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#organizational_unit_ids | AssuranceEnvironment#organizational_unit_ids}

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.regions"></a>

- *Type:* java.util.List<java.lang.String>

List of AWS regions in scope for evaluation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#regions | AssuranceEnvironment#regions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>>

The tags associated with the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#tags | AssuranceEnvironment#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putIdentityStore">putIdentityStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetDomainPrefix">resetDomainPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetEnvironmentScope">resetEnvironmentScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetIdentityStore">resetIdentityStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetKmsKeyArn">resetKmsKeyArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOperatorRole">resetOperatorRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOrganizationalUnitIds">resetOrganizationalUnitIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetRegions">resetRegions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putIdentityStore` <a name="putIdentityStore" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putIdentityStore"></a>

```java
public void putIdentityStore(AssuranceEnvironmentIdentityStore value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putIdentityStore.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<AssuranceEnvironmentTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>>

---

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetDescription"></a>

```java
public void resetDescription()
```

##### `resetDomainPrefix` <a name="resetDomainPrefix" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetDomainPrefix"></a>

```java
public void resetDomainPrefix()
```

##### `resetEnvironmentScope` <a name="resetEnvironmentScope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetEnvironmentScope"></a>

```java
public void resetEnvironmentScope()
```

##### `resetIdentityStore` <a name="resetIdentityStore" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetIdentityStore"></a>

```java
public void resetIdentityStore()
```

##### `resetKmsKeyArn` <a name="resetKmsKeyArn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetKmsKeyArn"></a>

```java
public void resetKmsKeyArn()
```

##### `resetOperatorRole` <a name="resetOperatorRole" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOperatorRole"></a>

```java
public void resetOperatorRole()
```

##### `resetOrganizationalUnitIds` <a name="resetOrganizationalUnitIds" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOrganizationalUnitIds"></a>

```java
public void resetOrganizationalUnitIds()
```

##### `resetRegions` <a name="resetRegions" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetRegions"></a>

```java
public void resetRegions()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetTags"></a>

```java
public void resetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AssuranceEnvironment resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isConstruct"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironment;

AssuranceEnvironment.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironment;

AssuranceEnvironment.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironment;

AssuranceEnvironment.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironment;

AssuranceEnvironment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),AssuranceEnvironment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a AssuranceEnvironment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the AssuranceEnvironment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing AssuranceEnvironment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the AssuranceEnvironment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentArn">environmentArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentId">environmentId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.identityStore">identityStore</a></code> | <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference">AssuranceEnvironmentIdentityStoreOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.serviceRole">serviceRole</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList">AssuranceEnvironmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.descriptionInput">descriptionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.domainPrefixInput">domainPrefixInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentNameInput">environmentNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentScopeInput">environmentScopeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.identityStoreInput">identityStoreInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.kmsKeyArnInput">kmsKeyArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.operatorRoleInput">operatorRoleInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.organizationalUnitIdsInput">organizationalUnitIdsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.regionsInput">regionsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.description">description</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.domainPrefix">domainPrefix</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentName">environmentName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentScope">environmentScope</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.kmsKeyArn">kmsKeyArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.operatorRole">operatorRole</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.organizationalUnitIds">organizationalUnitIds</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `environmentArn`<sup>Required</sup> <a name="environmentArn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentArn"></a>

```java
public java.lang.String getEnvironmentArn();
```

- *Type:* java.lang.String

---

##### `environmentId`<sup>Required</sup> <a name="environmentId" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentId"></a>

```java
public java.lang.String getEnvironmentId();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `identityStore`<sup>Required</sup> <a name="identityStore" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.identityStore"></a>

```java
public AssuranceEnvironmentIdentityStoreOutputReference getIdentityStore();
```

- *Type:* <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference">AssuranceEnvironmentIdentityStoreOutputReference</a>

---

##### `serviceRole`<sup>Required</sup> <a name="serviceRole" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.serviceRole"></a>

```java
public java.lang.String getServiceRole();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tags"></a>

```java
public AssuranceEnvironmentTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList">AssuranceEnvironmentTagsList</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.descriptionInput"></a>

```java
public java.lang.String getDescriptionInput();
```

- *Type:* java.lang.String

---

##### `domainPrefixInput`<sup>Optional</sup> <a name="domainPrefixInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.domainPrefixInput"></a>

```java
public java.lang.String getDomainPrefixInput();
```

- *Type:* java.lang.String

---

##### `environmentNameInput`<sup>Optional</sup> <a name="environmentNameInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentNameInput"></a>

```java
public java.lang.String getEnvironmentNameInput();
```

- *Type:* java.lang.String

---

##### `environmentScopeInput`<sup>Optional</sup> <a name="environmentScopeInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentScopeInput"></a>

```java
public java.lang.String getEnvironmentScopeInput();
```

- *Type:* java.lang.String

---

##### `identityStoreInput`<sup>Optional</sup> <a name="identityStoreInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.identityStoreInput"></a>

```java
public IResolvable|AssuranceEnvironmentIdentityStore getIdentityStoreInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a>

---

##### `kmsKeyArnInput`<sup>Optional</sup> <a name="kmsKeyArnInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.kmsKeyArnInput"></a>

```java
public java.lang.String getKmsKeyArnInput();
```

- *Type:* java.lang.String

---

##### `operatorRoleInput`<sup>Optional</sup> <a name="operatorRoleInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.operatorRoleInput"></a>

```java
public java.lang.String getOperatorRoleInput();
```

- *Type:* java.lang.String

---

##### `organizationalUnitIdsInput`<sup>Optional</sup> <a name="organizationalUnitIdsInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.organizationalUnitIdsInput"></a>

```java
public java.util.List<java.lang.String> getOrganizationalUnitIdsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `regionsInput`<sup>Optional</sup> <a name="regionsInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.regionsInput"></a>

```java
public java.util.List<java.lang.String> getRegionsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tagsInput"></a>

```java
public IResolvable|java.util.List<AssuranceEnvironmentTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

---

##### `domainPrefix`<sup>Required</sup> <a name="domainPrefix" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.domainPrefix"></a>

```java
public java.lang.String getDomainPrefix();
```

- *Type:* java.lang.String

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentName"></a>

```java
public java.lang.String getEnvironmentName();
```

- *Type:* java.lang.String

---

##### `environmentScope`<sup>Required</sup> <a name="environmentScope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentScope"></a>

```java
public java.lang.String getEnvironmentScope();
```

- *Type:* java.lang.String

---

##### `kmsKeyArn`<sup>Required</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.kmsKeyArn"></a>

```java
public java.lang.String getKmsKeyArn();
```

- *Type:* java.lang.String

---

##### `operatorRole`<sup>Required</sup> <a name="operatorRole" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.operatorRole"></a>

```java
public java.lang.String getOperatorRole();
```

- *Type:* java.lang.String

---

##### `organizationalUnitIds`<sup>Required</sup> <a name="organizationalUnitIds" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.organizationalUnitIds"></a>

```java
public java.util.List<java.lang.String> getOrganizationalUnitIds();
```

- *Type:* java.util.List<java.lang.String>

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.regions"></a>

```java
public java.util.List<java.lang.String> getRegions();
```

- *Type:* java.util.List<java.lang.String>

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### AssuranceEnvironmentConfig <a name="AssuranceEnvironmentConfig" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironmentConfig;

AssuranceEnvironmentConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .environmentName(java.lang.String)
//  .description(java.lang.String)
//  .domainPrefix(java.lang.String)
//  .environmentScope(java.lang.String)
//  .identityStore(AssuranceEnvironmentIdentityStore)
//  .kmsKeyArn(java.lang.String)
//  .operatorRole(java.lang.String)
//  .organizationalUnitIds(java.util.List<java.lang.String>)
//  .regions(java.util.List<java.lang.String>)
//  .tags(IResolvable|java.util.List<AssuranceEnvironmentTags>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.environmentName">environmentName</a></code> | <code>java.lang.String</code> | The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.description">description</a></code> | <code>java.lang.String</code> | Human-readable description of the environment. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.domainPrefix">domainPrefix</a></code> | <code>java.lang.String</code> | Domain prefix for the environment portal URL. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.environmentScope">environmentScope</a></code> | <code>java.lang.String</code> | The set of AWS accounts the environment evaluates. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.identityStore">identityStore</a></code> | <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a></code> | Identity store configuration for the environment. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.kmsKeyArn">kmsKeyArn</a></code> | <code>java.lang.String</code> | ARN of a customer-managed KMS key for evidence encryption. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.operatorRole">operatorRole</a></code> | <code>java.lang.String</code> | ARN of the IAM operator role used by AWS Assurance. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.organizationalUnitIds">organizationalUnitIds</a></code> | <code>java.util.List<java.lang.String></code> | Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | List of AWS regions in scope for evaluation. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>></code> | The tags associated with the environment. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.environmentName"></a>

```java
public java.lang.String getEnvironmentName();
```

- *Type:* java.lang.String

The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#environment_name | AssuranceEnvironment#environment_name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

Human-readable description of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#description | AssuranceEnvironment#description}

---

##### `domainPrefix`<sup>Optional</sup> <a name="domainPrefix" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.domainPrefix"></a>

```java
public java.lang.String getDomainPrefix();
```

- *Type:* java.lang.String

Domain prefix for the environment portal URL.

Must start with a lowercase letter, contain only lowercase letters, digits, and hyphens, and end with a lowercase letter or digit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#domain_prefix | AssuranceEnvironment#domain_prefix}

---

##### `environmentScope`<sup>Optional</sup> <a name="environmentScope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.environmentScope"></a>

```java
public java.lang.String getEnvironmentScope();
```

- *Type:* java.lang.String

The set of AWS accounts the environment evaluates.

ORGANIZATION evaluates the member accounts of the caller's AWS Organization and is created in the organization's management account; SINGLE_ACCOUNT evaluates only the caller's account. Defaults to SINGLE_ACCOUNT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#environment_scope | AssuranceEnvironment#environment_scope}

---

##### `identityStore`<sup>Optional</sup> <a name="identityStore" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.identityStore"></a>

```java
public AssuranceEnvironmentIdentityStore getIdentityStore();
```

- *Type:* <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a>

Identity store configuration for the environment.

AWS Assurance creates and manages the IAM Identity Center application on the customer's behalf.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#identity_store | AssuranceEnvironment#identity_store}

---

##### `kmsKeyArn`<sup>Optional</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.kmsKeyArn"></a>

```java
public java.lang.String getKmsKeyArn();
```

- *Type:* java.lang.String

ARN of a customer-managed KMS key for evidence encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#kms_key_arn | AssuranceEnvironment#kms_key_arn}

---

##### `operatorRole`<sup>Optional</sup> <a name="operatorRole" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.operatorRole"></a>

```java
public java.lang.String getOperatorRole();
```

- *Type:* java.lang.String

ARN of the IAM operator role used by AWS Assurance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#operator_role | AssuranceEnvironment#operator_role}

---

##### `organizationalUnitIds`<sup>Optional</sup> <a name="organizationalUnitIds" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.organizationalUnitIds"></a>

```java
public java.util.List<java.lang.String> getOrganizationalUnitIds();
```

- *Type:* java.util.List<java.lang.String>

Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#organizational_unit_ids | AssuranceEnvironment#organizational_unit_ids}

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.regions"></a>

```java
public java.util.List<java.lang.String> getRegions();
```

- *Type:* java.util.List<java.lang.String>

List of AWS regions in scope for evaluation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#regions | AssuranceEnvironment#regions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.tags"></a>

```java
public IResolvable|java.util.List<AssuranceEnvironmentTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>>

The tags associated with the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#tags | AssuranceEnvironment#tags}

---

### AssuranceEnvironmentIdentityStore <a name="AssuranceEnvironmentIdentityStore" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.Initializer"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironmentIdentityStore;

AssuranceEnvironmentIdentityStore.builder()
//  .identityCenterRole(java.lang.String)
//  .instanceArn(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.property.identityCenterRole">identityCenterRole</a></code> | <code>java.lang.String</code> | IAM role assumed via Trusted Identity Propagation to vend credentials for Identity Center users. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.property.instanceArn">instanceArn</a></code> | <code>java.lang.String</code> | ARN of the customer's IAM Identity Center instance. |

---

##### `identityCenterRole`<sup>Optional</sup> <a name="identityCenterRole" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.property.identityCenterRole"></a>

```java
public java.lang.String getIdentityCenterRole();
```

- *Type:* java.lang.String

IAM role assumed via Trusted Identity Propagation to vend credentials for Identity Center users.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#identity_center_role | AssuranceEnvironment#identity_center_role}

---

##### `instanceArn`<sup>Optional</sup> <a name="instanceArn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.property.instanceArn"></a>

```java
public java.lang.String getInstanceArn();
```

- *Type:* java.lang.String

ARN of the customer's IAM Identity Center instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#instance_arn | AssuranceEnvironment#instance_arn}

---

### AssuranceEnvironmentTags <a name="AssuranceEnvironmentTags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironmentTags;

AssuranceEnvironmentTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.property.key">key</a></code> | <code>java.lang.String</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.property.value">value</a></code> | <code>java.lang.String</code> | The tag value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#key | AssuranceEnvironment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#value | AssuranceEnvironment#value}

---

## Classes <a name="Classes" id="Classes"></a>

### AssuranceEnvironmentIdentityStoreOutputReference <a name="AssuranceEnvironmentIdentityStoreOutputReference" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironmentIdentityStoreOutputReference;

new AssuranceEnvironmentIdentityStoreOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resetIdentityCenterRole">resetIdentityCenterRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resetInstanceArn">resetInstanceArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIdentityCenterRole` <a name="resetIdentityCenterRole" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resetIdentityCenterRole"></a>

```java
public void resetIdentityCenterRole()
```

##### `resetInstanceArn` <a name="resetInstanceArn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resetInstanceArn"></a>

```java
public void resetInstanceArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.applicationArn">applicationArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.region">region</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.identityCenterRoleInput">identityCenterRoleInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.instanceArnInput">instanceArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.identityCenterRole">identityCenterRole</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.instanceArn">instanceArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `applicationArn`<sup>Required</sup> <a name="applicationArn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.applicationArn"></a>

```java
public java.lang.String getApplicationArn();
```

- *Type:* java.lang.String

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.region"></a>

```java
public java.lang.String getRegion();
```

- *Type:* java.lang.String

---

##### `identityCenterRoleInput`<sup>Optional</sup> <a name="identityCenterRoleInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.identityCenterRoleInput"></a>

```java
public java.lang.String getIdentityCenterRoleInput();
```

- *Type:* java.lang.String

---

##### `instanceArnInput`<sup>Optional</sup> <a name="instanceArnInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.instanceArnInput"></a>

```java
public java.lang.String getInstanceArnInput();
```

- *Type:* java.lang.String

---

##### `identityCenterRole`<sup>Required</sup> <a name="identityCenterRole" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.identityCenterRole"></a>

```java
public java.lang.String getIdentityCenterRole();
```

- *Type:* java.lang.String

---

##### `instanceArn`<sup>Required</sup> <a name="instanceArn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.instanceArn"></a>

```java
public java.lang.String getInstanceArn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.internalValue"></a>

```java
public IResolvable|AssuranceEnvironmentIdentityStore getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a>

---


### AssuranceEnvironmentTagsList <a name="AssuranceEnvironmentTagsList" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironmentTagsList;

new AssuranceEnvironmentTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.get"></a>

```java
public AssuranceEnvironmentTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<AssuranceEnvironmentTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>>

---


### AssuranceEnvironmentTagsOutputReference <a name="AssuranceEnvironmentTagsOutputReference" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.assurance_environment.AssuranceEnvironmentTagsOutputReference;

new AssuranceEnvironmentTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|AssuranceEnvironmentTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>

---



