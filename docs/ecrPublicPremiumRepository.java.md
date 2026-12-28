# `ecrPublicPremiumRepository` Submodule <a name="`ecrPublicPremiumRepository` Submodule" id="@cdktn/provider-awscc.ecrPublicPremiumRepository"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EcrPublicPremiumRepository <a name="EcrPublicPremiumRepository" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository | awscc_ecr_public_premium_repository}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepository;

EcrPublicPremiumRepository.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .marketplaceProducts(java.util.List<java.lang.String>)
    .repositoryName(java.lang.String)
//  .repositoryCatalogData(EcrPublicPremiumRepositoryRepositoryCatalogData)
//  .repositoryPolicyText(java.lang.String)
//  .state(java.lang.String)
//  .tags(IResolvable|java.util.List<EcrPublicPremiumRepositoryTags>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.marketplaceProducts">marketplaceProducts</a></code> | <code>java.util.List<java.lang.String></code> | The IDs of the AWS Marketplace products that grant access to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryName">repositoryName</a></code> | <code>java.lang.String</code> | The name to use for the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryCatalogData">repositoryCatalogData</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | The details about the premium repository that are displayed in the Amazon ECR Public Gallery. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryPolicyText">repositoryPolicyText</a></code> | <code>java.lang.String</code> | The JSON repository policy text to apply to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.state">state</a></code> | <code>java.lang.String</code> | The state of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>></code> | An array of key-value pairs to apply to this resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `marketplaceProducts`<sup>Required</sup> <a name="marketplaceProducts" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.marketplaceProducts"></a>

- *Type:* java.util.List<java.lang.String>

The IDs of the AWS Marketplace products that grant access to the premium repository.

Buyers entitled to any of these products can pull from the repository. You must own each product as an AWS Marketplace seller.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#marketplace_products | EcrPublicPremiumRepository#marketplace_products}

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryName"></a>

- *Type:* java.lang.String

The name to use for the premium repository.

The repository name may be specified on its own (such as nginx-web-app) or it can be prepended with a namespace to group the repository into a category (such as project-a/nginx-web-app). You can't change the name after the repository is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_name | EcrPublicPremiumRepository#repository_name}

---

##### `repositoryCatalogData`<sup>Optional</sup> <a name="repositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryCatalogData"></a>

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

The details about the premium repository that are displayed in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_catalog_data | EcrPublicPremiumRepository#repository_catalog_data}

---

##### `repositoryPolicyText`<sup>Optional</sup> <a name="repositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryPolicyText"></a>

- *Type:* java.lang.String

The JSON repository policy text to apply to the premium repository.

The policy controls access for the publisher's principals. It doesn't control which buyers can pull images; their AWS Marketplace entitlements do. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policy-examples.html in the Amazon ECR Public User Guide.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_policy_text | EcrPublicPremiumRepository#repository_policy_text}

---

##### `state`<sup>Optional</sup> <a name="state" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.state"></a>

- *Type:* java.lang.String

The state of the premium repository.

In DRAFT, only the publisher can access the repository. In AVAILABLE, entitled buyers can pull from the repository and it can appear in the Amazon ECR Public Gallery. In HIDDEN, entitled buyers can still pull but the repository doesn't appear in the Gallery. You can create a repository in DRAFT or AVAILABLE, but not HIDDEN. If you don't specify a state, the repository is created in DRAFT. You can change DRAFT to AVAILABLE, and AVAILABLE to or from HIDDEN. You can't change the state back to DRAFT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#state | EcrPublicPremiumRepository#state}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>>

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#tags | EcrPublicPremiumRepository#tags}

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

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putRepositoryCatalogData` <a name="putRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData"></a>

```java
public void putRepositoryCatalogData(EcrPublicPremiumRepositoryRepositoryCatalogData value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<EcrPublicPremiumRepositoryTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>>

---

##### `resetRepositoryCatalogData` <a name="resetRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryCatalogData"></a>

```java
public void resetRepositoryCatalogData()
```

##### `resetRepositoryPolicyText` <a name="resetRepositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryPolicyText"></a>

```java
public void resetRepositoryPolicyText()
```

##### `resetState` <a name="resetState" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetState"></a>

```java
public void resetState()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetTags"></a>

```java
public void resetTags()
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

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepository;

EcrPublicPremiumRepository.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepository;

EcrPublicPremiumRepository.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepository;

EcrPublicPremiumRepository.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepository;

EcrPublicPremiumRepository.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),EcrPublicPremiumRepository.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a EcrPublicPremiumRepository resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the EcrPublicPremiumRepository to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing EcrPublicPremiumRepository that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the EcrPublicPremiumRepository to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData">repositoryCatalogData</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri">repositoryUri</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput">marketplaceProductsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput">repositoryCatalogDataInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput">repositoryNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput">repositoryPolicyTextInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput">stateInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts">marketplaceProducts</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName">repositoryName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText">repositoryPolicyText</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state">state</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `repositoryCatalogData`<sup>Required</sup> <a name="repositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData"></a>

```java
public EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference getRepositoryCatalogData();
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a>

---

##### `repositoryUri`<sup>Required</sup> <a name="repositoryUri" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri"></a>

```java
public java.lang.String getRepositoryUri();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags"></a>

```java
public EcrPublicPremiumRepositoryTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a>

---

##### `marketplaceProductsInput`<sup>Optional</sup> <a name="marketplaceProductsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput"></a>

```java
public java.util.List<java.lang.String> getMarketplaceProductsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `repositoryCatalogDataInput`<sup>Optional</sup> <a name="repositoryCatalogDataInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput"></a>

```java
public IResolvable|EcrPublicPremiumRepositoryRepositoryCatalogData getRepositoryCatalogDataInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---

##### `repositoryNameInput`<sup>Optional</sup> <a name="repositoryNameInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput"></a>

```java
public java.lang.String getRepositoryNameInput();
```

- *Type:* java.lang.String

---

##### `repositoryPolicyTextInput`<sup>Optional</sup> <a name="repositoryPolicyTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput"></a>

```java
public java.lang.String getRepositoryPolicyTextInput();
```

- *Type:* java.lang.String

---

##### `stateInput`<sup>Optional</sup> <a name="stateInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput"></a>

```java
public java.lang.String getStateInput();
```

- *Type:* java.lang.String

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput"></a>

```java
public IResolvable|java.util.List<EcrPublicPremiumRepositoryTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>>

---

##### `marketplaceProducts`<sup>Required</sup> <a name="marketplaceProducts" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts"></a>

```java
public java.util.List<java.lang.String> getMarketplaceProducts();
```

- *Type:* java.util.List<java.lang.String>

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName"></a>

```java
public java.lang.String getRepositoryName();
```

- *Type:* java.lang.String

---

##### `repositoryPolicyText`<sup>Required</sup> <a name="repositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText"></a>

```java
public java.lang.String getRepositoryPolicyText();
```

- *Type:* java.lang.String

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state"></a>

```java
public java.lang.String getState();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### EcrPublicPremiumRepositoryConfig <a name="EcrPublicPremiumRepositoryConfig" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepositoryConfig;

EcrPublicPremiumRepositoryConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .marketplaceProducts(java.util.List<java.lang.String>)
    .repositoryName(java.lang.String)
//  .repositoryCatalogData(EcrPublicPremiumRepositoryRepositoryCatalogData)
//  .repositoryPolicyText(java.lang.String)
//  .state(java.lang.String)
//  .tags(IResolvable|java.util.List<EcrPublicPremiumRepositoryTags>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts">marketplaceProducts</a></code> | <code>java.util.List<java.lang.String></code> | The IDs of the AWS Marketplace products that grant access to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName">repositoryName</a></code> | <code>java.lang.String</code> | The name to use for the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData">repositoryCatalogData</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | The details about the premium repository that are displayed in the Amazon ECR Public Gallery. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText">repositoryPolicyText</a></code> | <code>java.lang.String</code> | The JSON repository policy text to apply to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state">state</a></code> | <code>java.lang.String</code> | The state of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>></code> | An array of key-value pairs to apply to this resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `marketplaceProducts`<sup>Required</sup> <a name="marketplaceProducts" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts"></a>

```java
public java.util.List<java.lang.String> getMarketplaceProducts();
```

- *Type:* java.util.List<java.lang.String>

The IDs of the AWS Marketplace products that grant access to the premium repository.

Buyers entitled to any of these products can pull from the repository. You must own each product as an AWS Marketplace seller.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#marketplace_products | EcrPublicPremiumRepository#marketplace_products}

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName"></a>

```java
public java.lang.String getRepositoryName();
```

- *Type:* java.lang.String

The name to use for the premium repository.

The repository name may be specified on its own (such as nginx-web-app) or it can be prepended with a namespace to group the repository into a category (such as project-a/nginx-web-app). You can't change the name after the repository is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_name | EcrPublicPremiumRepository#repository_name}

---

##### `repositoryCatalogData`<sup>Optional</sup> <a name="repositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData"></a>

```java
public EcrPublicPremiumRepositoryRepositoryCatalogData getRepositoryCatalogData();
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

The details about the premium repository that are displayed in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_catalog_data | EcrPublicPremiumRepository#repository_catalog_data}

---

##### `repositoryPolicyText`<sup>Optional</sup> <a name="repositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText"></a>

```java
public java.lang.String getRepositoryPolicyText();
```

- *Type:* java.lang.String

The JSON repository policy text to apply to the premium repository.

The policy controls access for the publisher's principals. It doesn't control which buyers can pull images; their AWS Marketplace entitlements do. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policy-examples.html in the Amazon ECR Public User Guide.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_policy_text | EcrPublicPremiumRepository#repository_policy_text}

---

##### `state`<sup>Optional</sup> <a name="state" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state"></a>

```java
public java.lang.String getState();
```

- *Type:* java.lang.String

The state of the premium repository.

In DRAFT, only the publisher can access the repository. In AVAILABLE, entitled buyers can pull from the repository and it can appear in the Amazon ECR Public Gallery. In HIDDEN, entitled buyers can still pull but the repository doesn't appear in the Gallery. You can create a repository in DRAFT or AVAILABLE, but not HIDDEN. If you don't specify a state, the repository is created in DRAFT. You can change DRAFT to AVAILABLE, and AVAILABLE to or from HIDDEN. You can't change the state back to DRAFT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#state | EcrPublicPremiumRepository#state}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags"></a>

```java
public IResolvable|java.util.List<EcrPublicPremiumRepositoryTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>>

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#tags | EcrPublicPremiumRepository#tags}

---

### EcrPublicPremiumRepositoryRepositoryCatalogData <a name="EcrPublicPremiumRepositoryRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.Initializer"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepositoryRepositoryCatalogData;

EcrPublicPremiumRepositoryRepositoryCatalogData.builder()
//  .aboutText(java.lang.String)
//  .architectures(java.util.List<java.lang.String>)
//  .categories(java.util.List<java.lang.String>)
//  .operatingSystems(java.util.List<java.lang.String>)
//  .repositoryDescription(java.lang.String)
//  .usageText(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText">aboutText</a></code> | <code>java.lang.String</code> | Provide a detailed description of the repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures">architectures</a></code> | <code>java.util.List<java.lang.String></code> | Select the system architectures that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories">categories</a></code> | <code>java.util.List<java.lang.String></code> | Select up to three categories that describe the images in your repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems">operatingSystems</a></code> | <code>java.util.List<java.lang.String></code> | Select the operating systems that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription">repositoryDescription</a></code> | <code>java.lang.String</code> | The description of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText">usageText</a></code> | <code>java.lang.String</code> | Provide detailed information about how to use the images in the repository. |

---

##### `aboutText`<sup>Optional</sup> <a name="aboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText"></a>

```java
public java.lang.String getAboutText();
```

- *Type:* java.lang.String

Provide a detailed description of the repository.

Identify what is included in the repository, any licensing details, or other relevant information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#about_text | EcrPublicPremiumRepository#about_text}

---

##### `architectures`<sup>Optional</sup> <a name="architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures"></a>

```java
public java.util.List<java.lang.String> getArchitectures();
```

- *Type:* java.util.List<java.lang.String>

Select the system architectures that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#architectures | EcrPublicPremiumRepository#architectures}

---

##### `categories`<sup>Optional</sup> <a name="categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories"></a>

```java
public java.util.List<java.lang.String> getCategories();
```

- *Type:* java.util.List<java.lang.String>

Select up to three categories that describe the images in your repository.

Categories help buyers find the repository in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#categories | EcrPublicPremiumRepository#categories}

---

##### `operatingSystems`<sup>Optional</sup> <a name="operatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems"></a>

```java
public java.util.List<java.lang.String> getOperatingSystems();
```

- *Type:* java.util.List<java.lang.String>

Select the operating systems that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#operating_systems | EcrPublicPremiumRepository#operating_systems}

---

##### `repositoryDescription`<sup>Optional</sup> <a name="repositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription"></a>

```java
public java.lang.String getRepositoryDescription();
```

- *Type:* java.lang.String

The description of the premium repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_description | EcrPublicPremiumRepository#repository_description}

---

##### `usageText`<sup>Optional</sup> <a name="usageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText"></a>

```java
public java.lang.String getUsageText();
```

- *Type:* java.lang.String

Provide detailed information about how to use the images in the repository.

This provides context, support information, and additional usage details for users of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#usage_text | EcrPublicPremiumRepository#usage_text}

---

### EcrPublicPremiumRepositoryTags <a name="EcrPublicPremiumRepositoryTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepositoryTags;

EcrPublicPremiumRepositoryTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key">key</a></code> | <code>java.lang.String</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value">value</a></code> | <code>java.lang.String</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The key name of the tag.

You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#key | EcrPublicPremiumRepository#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The value for the tag.

You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#value | EcrPublicPremiumRepository#value}

---

## Classes <a name="Classes" id="Classes"></a>

### EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference <a name="EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference;

new EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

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

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAboutText` <a name="resetAboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetAboutText"></a>

```java
public void resetAboutText()
```

##### `resetArchitectures` <a name="resetArchitectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetArchitectures"></a>

```java
public void resetArchitectures()
```

##### `resetCategories` <a name="resetCategories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetCategories"></a>

```java
public void resetCategories()
```

##### `resetOperatingSystems` <a name="resetOperatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetOperatingSystems"></a>

```java
public void resetOperatingSystems()
```

##### `resetRepositoryDescription` <a name="resetRepositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetRepositoryDescription"></a>

```java
public void resetRepositoryDescription()
```

##### `resetUsageText` <a name="resetUsageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetUsageText"></a>

```java
public void resetUsageText()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput">aboutTextInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput">architecturesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput">categoriesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput">operatingSystemsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput">repositoryDescriptionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput">usageTextInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText">aboutText</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures">architectures</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories">categories</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems">operatingSystems</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription">repositoryDescription</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText">usageText</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `aboutTextInput`<sup>Optional</sup> <a name="aboutTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput"></a>

```java
public java.lang.String getAboutTextInput();
```

- *Type:* java.lang.String

---

##### `architecturesInput`<sup>Optional</sup> <a name="architecturesInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput"></a>

```java
public java.util.List<java.lang.String> getArchitecturesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `categoriesInput`<sup>Optional</sup> <a name="categoriesInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput"></a>

```java
public java.util.List<java.lang.String> getCategoriesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `operatingSystemsInput`<sup>Optional</sup> <a name="operatingSystemsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput"></a>

```java
public java.util.List<java.lang.String> getOperatingSystemsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `repositoryDescriptionInput`<sup>Optional</sup> <a name="repositoryDescriptionInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput"></a>

```java
public java.lang.String getRepositoryDescriptionInput();
```

- *Type:* java.lang.String

---

##### `usageTextInput`<sup>Optional</sup> <a name="usageTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput"></a>

```java
public java.lang.String getUsageTextInput();
```

- *Type:* java.lang.String

---

##### `aboutText`<sup>Required</sup> <a name="aboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText"></a>

```java
public java.lang.String getAboutText();
```

- *Type:* java.lang.String

---

##### `architectures`<sup>Required</sup> <a name="architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures"></a>

```java
public java.util.List<java.lang.String> getArchitectures();
```

- *Type:* java.util.List<java.lang.String>

---

##### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories"></a>

```java
public java.util.List<java.lang.String> getCategories();
```

- *Type:* java.util.List<java.lang.String>

---

##### `operatingSystems`<sup>Required</sup> <a name="operatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems"></a>

```java
public java.util.List<java.lang.String> getOperatingSystems();
```

- *Type:* java.util.List<java.lang.String>

---

##### `repositoryDescription`<sup>Required</sup> <a name="repositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription"></a>

```java
public java.lang.String getRepositoryDescription();
```

- *Type:* java.lang.String

---

##### `usageText`<sup>Required</sup> <a name="usageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText"></a>

```java
public java.lang.String getUsageText();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue"></a>

```java
public IResolvable|EcrPublicPremiumRepositoryRepositoryCatalogData getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---


### EcrPublicPremiumRepositoryTagsList <a name="EcrPublicPremiumRepositoryTagsList" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepositoryTagsList;

new EcrPublicPremiumRepositoryTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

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

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get"></a>

```java
public EcrPublicPremiumRepositoryTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<EcrPublicPremiumRepositoryTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>>

---


### EcrPublicPremiumRepositoryTagsOutputReference <a name="EcrPublicPremiumRepositoryTagsOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.ecr_public_premium_repository.EcrPublicPremiumRepositoryTagsOutputReference;

new EcrPublicPremiumRepositoryTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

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

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|EcrPublicPremiumRepositoryTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>

---



