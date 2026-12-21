# `elasticloadbalancingproxyProxy` Submodule <a name="`elasticloadbalancingproxyProxy` Submodule" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ElasticloadbalancingproxyProxy <a name="ElasticloadbalancingproxyProxy" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy awscc_elasticloadbalancingproxy_proxy}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxy;

ElasticloadbalancingproxyProxy.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .ipAddressingConfiguration(ElasticloadbalancingproxyProxyIpAddressingConfiguration)
    .name(java.lang.String)
    .proxyVersion(java.lang.String)
    .roleArn(java.lang.String)
    .securityGroups(java.util.List<java.lang.String>)
    .subnets(java.util.List<java.lang.String>)
    .type(java.lang.String)
//  .attributes(IResolvable|java.util.List<ElasticloadbalancingproxyProxyAttributes>)
//  .configurationArchive(ElasticloadbalancingproxyProxyConfigurationArchive)
//  .configurationFile(ElasticloadbalancingproxyProxyConfigurationFile)
//  .customerKmsKeyArn(java.lang.String)
//  .tags(IResolvable|java.util.List<ElasticloadbalancingproxyProxyTags>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.ipAddressingConfiguration">ipAddressingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The name of the proxy. The name must be unique within your account for the Region. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.proxyVersion">proxyVersion</a></code> | <code>java.lang.String</code> | The version of the proxy software to run. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.roleArn">roleArn</a></code> | <code>java.lang.String</code> | The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.securityGroups">securityGroups</a></code> | <code>java.util.List<java.lang.String></code> | The IDs of the security groups associated with the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.subnets">subnets</a></code> | <code>java.util.List<java.lang.String></code> | The IDs of the subnets the proxy is deployed into. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.type">type</a></code> | <code>java.lang.String</code> | The type of the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.attributes">attributes</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>></code> | The configurable attributes of the proxy, as a list of key-value pairs. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.configurationArchive">configurationArchive</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.configurationFile">configurationFile</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | The configuration file for the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.customerKmsKeyArn">customerKmsKeyArn</a></code> | <code>java.lang.String</code> | The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>></code> | The tags assigned to the proxy. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `ipAddressingConfiguration`<sup>Required</sup> <a name="ipAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.ipAddressingConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ip_addressing_configuration ElasticloadbalancingproxyProxy#ip_addressing_configuration}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The name of the proxy. The name must be unique within your account for the Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#name ElasticloadbalancingproxyProxy#name}

---

##### `proxyVersion`<sup>Required</sup> <a name="proxyVersion" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.proxyVersion"></a>

- *Type:* java.lang.String

The version of the proxy software to run.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#proxy_version ElasticloadbalancingproxyProxy#proxy_version}

---

##### `roleArn`<sup>Required</sup> <a name="roleArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.roleArn"></a>

- *Type:* java.lang.String

The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services.

The role's trust policy must allow the ELB for Envoy service to assume the role.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#role_arn ElasticloadbalancingproxyProxy#role_arn}

---

##### `securityGroups`<sup>Required</sup> <a name="securityGroups" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.securityGroups"></a>

- *Type:* java.util.List<java.lang.String>

The IDs of the security groups associated with the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#security_groups ElasticloadbalancingproxyProxy#security_groups}

---

##### `subnets`<sup>Required</sup> <a name="subnets" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.subnets"></a>

- *Type:* java.util.List<java.lang.String>

The IDs of the subnets the proxy is deployed into.

All subnets must belong to the same VPC and must be in distinct Availability Zones.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#subnets ElasticloadbalancingproxyProxy#subnets}

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.type"></a>

- *Type:* java.lang.String

The type of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#type ElasticloadbalancingproxyProxy#type}

---

##### `attributes`<sup>Optional</sup> <a name="attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.attributes"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>>

The configurable attributes of the proxy, as a list of key-value pairs.

Attributes you omit are set to their service-assigned defaults, and removing one from your template resets it to its default. Some attributes can be set only at creation; changing one afterward fails and leaves the proxy unchanged. The AWS WAF setup is one such create-time choice: no web ACL is attached unless you set waf.web_acl_arn at creation to a web ACL you own.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#attributes ElasticloadbalancingproxyProxy#attributes}

---

##### `configurationArchive`<sup>Optional</sup> <a name="configurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.configurationArchive"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_archive ElasticloadbalancingproxyProxy#configuration_archive}

---

##### `configurationFile`<sup>Optional</sup> <a name="configurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.configurationFile"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

The configuration file for the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_file ElasticloadbalancingproxyProxy#configuration_file}

---

##### `customerKmsKeyArn`<sup>Optional</sup> <a name="customerKmsKeyArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.customerKmsKeyArn"></a>

- *Type:* java.lang.String

The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration.

Omit it to use a key owned by the service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#customer_kms_key_arn ElasticloadbalancingproxyProxy#customer_kms_key_arn}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>>

The tags assigned to the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#tags ElasticloadbalancingproxyProxy#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putAttributes">putAttributes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationArchive">putConfigurationArchive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationFile">putConfigurationFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration">putIpAddressingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetAttributes">resetAttributes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationArchive">resetConfigurationArchive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationFile">resetConfigurationFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetCustomerKmsKeyArn">resetCustomerKmsKeyArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAttributes` <a name="putAttributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putAttributes"></a>

```java
public void putAttributes(IResolvable|java.util.List<ElasticloadbalancingproxyProxyAttributes> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putAttributes.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>>

---

##### `putConfigurationArchive` <a name="putConfigurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationArchive"></a>

```java
public void putConfigurationArchive(ElasticloadbalancingproxyProxyConfigurationArchive value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationArchive.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

---

##### `putConfigurationFile` <a name="putConfigurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationFile"></a>

```java
public void putConfigurationFile(ElasticloadbalancingproxyProxyConfigurationFile value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationFile.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

---

##### `putIpAddressingConfiguration` <a name="putIpAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration"></a>

```java
public void putIpAddressingConfiguration(ElasticloadbalancingproxyProxyIpAddressingConfiguration value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<ElasticloadbalancingproxyProxyTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>>

---

##### `resetAttributes` <a name="resetAttributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetAttributes"></a>

```java
public void resetAttributes()
```

##### `resetConfigurationArchive` <a name="resetConfigurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationArchive"></a>

```java
public void resetConfigurationArchive()
```

##### `resetConfigurationFile` <a name="resetConfigurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationFile"></a>

```java
public void resetConfigurationFile()
```

##### `resetCustomerKmsKeyArn` <a name="resetCustomerKmsKeyArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetCustomerKmsKeyArn"></a>

```java
public void resetCustomerKmsKeyArn()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetTags"></a>

```java
public void resetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a ElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isConstruct"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxy;

ElasticloadbalancingproxyProxy.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxy;

ElasticloadbalancingproxyProxy.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxy;

ElasticloadbalancingproxyProxy.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxy;

ElasticloadbalancingproxyProxy.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),ElasticloadbalancingproxyProxy.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a ElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the ElasticloadbalancingproxyProxy to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing ElasticloadbalancingproxyProxy that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the ElasticloadbalancingproxyProxy to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributes">attributes</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList">ElasticloadbalancingproxyProxyAttributesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.availabilityZones">availabilityZones</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList">ElasticloadbalancingproxyProxyAvailabilityZonesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchive">configurationArchive</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFile">configurationFile</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference">ElasticloadbalancingproxyProxyConfigurationFileOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationMetadata">configurationMetadata</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dnsName">dnsName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfiguration">ipAddressingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList">ElasticloadbalancingproxyProxyTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.vpcId">vpcId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributesInput">attributesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchiveInput">configurationArchiveInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFileInput">configurationFileInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArnInput">customerKmsKeyArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfigurationInput">ipAddressingConfigurationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersionInput">proxyVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArnInput">roleArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroupsInput">securityGroupsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnetsInput">subnetsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.typeInput">typeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArn">customerKmsKeyArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersion">proxyVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArn">roleArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroups">securityGroups</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnets">subnets</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `attributes`<sup>Required</sup> <a name="attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributes"></a>

```java
public ElasticloadbalancingproxyProxyAttributesList getAttributes();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList">ElasticloadbalancingproxyProxyAttributesList</a>

---

##### `availabilityZones`<sup>Required</sup> <a name="availabilityZones" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.availabilityZones"></a>

```java
public ElasticloadbalancingproxyProxyAvailabilityZonesList getAvailabilityZones();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList">ElasticloadbalancingproxyProxyAvailabilityZonesList</a>

---

##### `configurationArchive`<sup>Required</sup> <a name="configurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchive"></a>

```java
public ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference getConfigurationArchive();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a>

---

##### `configurationFile`<sup>Required</sup> <a name="configurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFile"></a>

```java
public ElasticloadbalancingproxyProxyConfigurationFileOutputReference getConfigurationFile();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference">ElasticloadbalancingproxyProxyConfigurationFileOutputReference</a>

---

##### `configurationMetadata`<sup>Required</sup> <a name="configurationMetadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationMetadata"></a>

```java
public ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference getConfigurationMetadata();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `dnsName`<sup>Required</sup> <a name="dnsName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dnsName"></a>

```java
public java.lang.String getDnsName();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `ipAddressingConfiguration`<sup>Required</sup> <a name="ipAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfiguration"></a>

```java
public ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference getIpAddressingConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a>

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tags"></a>

```java
public ElasticloadbalancingproxyProxyTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList">ElasticloadbalancingproxyProxyTagsList</a>

---

##### `vpcId`<sup>Required</sup> <a name="vpcId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.vpcId"></a>

```java
public java.lang.String getVpcId();
```

- *Type:* java.lang.String

---

##### `attributesInput`<sup>Optional</sup> <a name="attributesInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributesInput"></a>

```java
public IResolvable|java.util.List<ElasticloadbalancingproxyProxyAttributes> getAttributesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>>

---

##### `configurationArchiveInput`<sup>Optional</sup> <a name="configurationArchiveInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchiveInput"></a>

```java
public IResolvable|ElasticloadbalancingproxyProxyConfigurationArchive getConfigurationArchiveInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

---

##### `configurationFileInput`<sup>Optional</sup> <a name="configurationFileInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFileInput"></a>

```java
public IResolvable|ElasticloadbalancingproxyProxyConfigurationFile getConfigurationFileInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

---

##### `customerKmsKeyArnInput`<sup>Optional</sup> <a name="customerKmsKeyArnInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArnInput"></a>

```java
public java.lang.String getCustomerKmsKeyArnInput();
```

- *Type:* java.lang.String

---

##### `ipAddressingConfigurationInput`<sup>Optional</sup> <a name="ipAddressingConfigurationInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfigurationInput"></a>

```java
public IResolvable|ElasticloadbalancingproxyProxyIpAddressingConfiguration getIpAddressingConfigurationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `proxyVersionInput`<sup>Optional</sup> <a name="proxyVersionInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersionInput"></a>

```java
public java.lang.String getProxyVersionInput();
```

- *Type:* java.lang.String

---

##### `roleArnInput`<sup>Optional</sup> <a name="roleArnInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArnInput"></a>

```java
public java.lang.String getRoleArnInput();
```

- *Type:* java.lang.String

---

##### `securityGroupsInput`<sup>Optional</sup> <a name="securityGroupsInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroupsInput"></a>

```java
public java.util.List<java.lang.String> getSecurityGroupsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `subnetsInput`<sup>Optional</sup> <a name="subnetsInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnetsInput"></a>

```java
public java.util.List<java.lang.String> getSubnetsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tagsInput"></a>

```java
public IResolvable|java.util.List<ElasticloadbalancingproxyProxyTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>>

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.typeInput"></a>

```java
public java.lang.String getTypeInput();
```

- *Type:* java.lang.String

---

##### `customerKmsKeyArn`<sup>Required</sup> <a name="customerKmsKeyArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArn"></a>

```java
public java.lang.String getCustomerKmsKeyArn();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `proxyVersion`<sup>Required</sup> <a name="proxyVersion" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersion"></a>

```java
public java.lang.String getProxyVersion();
```

- *Type:* java.lang.String

---

##### `roleArn`<sup>Required</sup> <a name="roleArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArn"></a>

```java
public java.lang.String getRoleArn();
```

- *Type:* java.lang.String

---

##### `securityGroups`<sup>Required</sup> <a name="securityGroups" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroups"></a>

```java
public java.util.List<java.lang.String> getSecurityGroups();
```

- *Type:* java.util.List<java.lang.String>

---

##### `subnets`<sup>Required</sup> <a name="subnets" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnets"></a>

```java
public java.util.List<java.lang.String> getSubnets();
```

- *Type:* java.util.List<java.lang.String>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### ElasticloadbalancingproxyProxyAttributes <a name="ElasticloadbalancingproxyProxyAttributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyAttributes;

ElasticloadbalancingproxyProxyAttributes.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.key">key</a></code> | <code>java.lang.String</code> | The name of the attribute. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.value">value</a></code> | <code>java.lang.String</code> | The value of the attribute. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The name of the attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#key ElasticloadbalancingproxyProxy#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The value of the attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#value ElasticloadbalancingproxyProxy#value}

---

### ElasticloadbalancingproxyProxyAvailabilityZones <a name="ElasticloadbalancingproxyProxyAvailabilityZones" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyAvailabilityZones;

ElasticloadbalancingproxyProxyAvailabilityZones.builder()
    .build();
```


### ElasticloadbalancingproxyProxyConfig <a name="ElasticloadbalancingproxyProxyConfig" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyConfig;

ElasticloadbalancingproxyProxyConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .ipAddressingConfiguration(ElasticloadbalancingproxyProxyIpAddressingConfiguration)
    .name(java.lang.String)
    .proxyVersion(java.lang.String)
    .roleArn(java.lang.String)
    .securityGroups(java.util.List<java.lang.String>)
    .subnets(java.util.List<java.lang.String>)
    .type(java.lang.String)
//  .attributes(IResolvable|java.util.List<ElasticloadbalancingproxyProxyAttributes>)
//  .configurationArchive(ElasticloadbalancingproxyProxyConfigurationArchive)
//  .configurationFile(ElasticloadbalancingproxyProxyConfigurationFile)
//  .customerKmsKeyArn(java.lang.String)
//  .tags(IResolvable|java.util.List<ElasticloadbalancingproxyProxyTags>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.ipAddressingConfiguration">ipAddressingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.name">name</a></code> | <code>java.lang.String</code> | The name of the proxy. The name must be unique within your account for the Region. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.proxyVersion">proxyVersion</a></code> | <code>java.lang.String</code> | The version of the proxy software to run. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.roleArn">roleArn</a></code> | <code>java.lang.String</code> | The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.securityGroups">securityGroups</a></code> | <code>java.util.List<java.lang.String></code> | The IDs of the security groups associated with the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.subnets">subnets</a></code> | <code>java.util.List<java.lang.String></code> | The IDs of the subnets the proxy is deployed into. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.type">type</a></code> | <code>java.lang.String</code> | The type of the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.attributes">attributes</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>></code> | The configurable attributes of the proxy, as a list of key-value pairs. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationArchive">configurationArchive</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationFile">configurationFile</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | The configuration file for the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.customerKmsKeyArn">customerKmsKeyArn</a></code> | <code>java.lang.String</code> | The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>></code> | The tags assigned to the proxy. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `ipAddressingConfiguration`<sup>Required</sup> <a name="ipAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.ipAddressingConfiguration"></a>

```java
public ElasticloadbalancingproxyProxyIpAddressingConfiguration getIpAddressingConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ip_addressing_configuration ElasticloadbalancingproxyProxy#ip_addressing_configuration}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The name of the proxy. The name must be unique within your account for the Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#name ElasticloadbalancingproxyProxy#name}

---

##### `proxyVersion`<sup>Required</sup> <a name="proxyVersion" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.proxyVersion"></a>

```java
public java.lang.String getProxyVersion();
```

- *Type:* java.lang.String

The version of the proxy software to run.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#proxy_version ElasticloadbalancingproxyProxy#proxy_version}

---

##### `roleArn`<sup>Required</sup> <a name="roleArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.roleArn"></a>

```java
public java.lang.String getRoleArn();
```

- *Type:* java.lang.String

The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services.

The role's trust policy must allow the ELB for Envoy service to assume the role.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#role_arn ElasticloadbalancingproxyProxy#role_arn}

---

##### `securityGroups`<sup>Required</sup> <a name="securityGroups" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.securityGroups"></a>

```java
public java.util.List<java.lang.String> getSecurityGroups();
```

- *Type:* java.util.List<java.lang.String>

The IDs of the security groups associated with the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#security_groups ElasticloadbalancingproxyProxy#security_groups}

---

##### `subnets`<sup>Required</sup> <a name="subnets" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.subnets"></a>

```java
public java.util.List<java.lang.String> getSubnets();
```

- *Type:* java.util.List<java.lang.String>

The IDs of the subnets the proxy is deployed into.

All subnets must belong to the same VPC and must be in distinct Availability Zones.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#subnets ElasticloadbalancingproxyProxy#subnets}

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

The type of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#type ElasticloadbalancingproxyProxy#type}

---

##### `attributes`<sup>Optional</sup> <a name="attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.attributes"></a>

```java
public IResolvable|java.util.List<ElasticloadbalancingproxyProxyAttributes> getAttributes();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>>

The configurable attributes of the proxy, as a list of key-value pairs.

Attributes you omit are set to their service-assigned defaults, and removing one from your template resets it to its default. Some attributes can be set only at creation; changing one afterward fails and leaves the proxy unchanged. The AWS WAF setup is one such create-time choice: no web ACL is attached unless you set waf.web_acl_arn at creation to a web ACL you own.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#attributes ElasticloadbalancingproxyProxy#attributes}

---

##### `configurationArchive`<sup>Optional</sup> <a name="configurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationArchive"></a>

```java
public ElasticloadbalancingproxyProxyConfigurationArchive getConfigurationArchive();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_archive ElasticloadbalancingproxyProxy#configuration_archive}

---

##### `configurationFile`<sup>Optional</sup> <a name="configurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationFile"></a>

```java
public ElasticloadbalancingproxyProxyConfigurationFile getConfigurationFile();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

The configuration file for the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_file ElasticloadbalancingproxyProxy#configuration_file}

---

##### `customerKmsKeyArn`<sup>Optional</sup> <a name="customerKmsKeyArn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.customerKmsKeyArn"></a>

```java
public java.lang.String getCustomerKmsKeyArn();
```

- *Type:* java.lang.String

The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration.

Omit it to use a key owned by the service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#customer_kms_key_arn ElasticloadbalancingproxyProxy#customer_kms_key_arn}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.tags"></a>

```java
public IResolvable|java.util.List<ElasticloadbalancingproxyProxyTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>>

The tags assigned to the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#tags ElasticloadbalancingproxyProxy#tags}

---

### ElasticloadbalancingproxyProxyConfigurationArchive <a name="ElasticloadbalancingproxyProxyConfigurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyConfigurationArchive;

ElasticloadbalancingproxyProxyConfigurationArchive.builder()
//  .configurationBytes(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive.property.configurationBytes">configurationBytes</a></code> | <code>java.lang.String</code> | The base64-encoded contents of the proxy configuration archive. |

---

##### `configurationBytes`<sup>Optional</sup> <a name="configurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive.property.configurationBytes"></a>

```java
public java.lang.String getConfigurationBytes();
```

- *Type:* java.lang.String

The base64-encoded contents of the proxy configuration archive.

The decoded contents must be a valid ZIP archive with at least one entry. The archive can be at most 10 MB (10,485,760 bytes), with at most 50 entries and at most 50 MB (52,428,800 bytes) of uncompressed content.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes ElasticloadbalancingproxyProxy#configuration_bytes}

---

### ElasticloadbalancingproxyProxyConfigurationFile <a name="ElasticloadbalancingproxyProxyConfigurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyConfigurationFile;

ElasticloadbalancingproxyProxyConfigurationFile.builder()
//  .configurationBytes(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile.property.configurationBytes">configurationBytes</a></code> | <code>java.lang.String</code> | The base64-encoded contents of the proxy configuration file. |

---

##### `configurationBytes`<sup>Optional</sup> <a name="configurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile.property.configurationBytes"></a>

```java
public java.lang.String getConfigurationBytes();
```

- *Type:* java.lang.String

The base64-encoded contents of the proxy configuration file.

The decoded contents must be a valid Envoy bootstrap configuration for the requested proxy version, and can be at most 128 KB (131,072 bytes).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes ElasticloadbalancingproxyProxy#configuration_bytes}

---

### ElasticloadbalancingproxyProxyConfigurationMetadata <a name="ElasticloadbalancingproxyProxyConfigurationMetadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyConfigurationMetadata;

ElasticloadbalancingproxyProxyConfigurationMetadata.builder()
    .build();
```


### ElasticloadbalancingproxyProxyIpAddressingConfiguration <a name="ElasticloadbalancingproxyProxyIpAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration;

ElasticloadbalancingproxyProxyIpAddressingConfiguration.builder()
    .ipv4Addressability(java.lang.String)
    .ipv6Addressability(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv4Addressability">ipv4Addressability</a></code> | <code>java.lang.String</code> | The IPv4 addressability of the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv6Addressability">ipv6Addressability</a></code> | <code>java.lang.String</code> | The IPv6 addressability of the proxy. |

---

##### `ipv4Addressability`<sup>Required</sup> <a name="ipv4Addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv4Addressability"></a>

```java
public java.lang.String getIpv4Addressability();
```

- *Type:* java.lang.String

The IPv4 addressability of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_4_addressability ElasticloadbalancingproxyProxy#ipv_4_addressability}

---

##### `ipv6Addressability`<sup>Required</sup> <a name="ipv6Addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv6Addressability"></a>

```java
public java.lang.String getIpv6Addressability();
```

- *Type:* java.lang.String

The IPv6 addressability of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_6_addressability ElasticloadbalancingproxyProxy#ipv_6_addressability}

---

### ElasticloadbalancingproxyProxyTags <a name="ElasticloadbalancingproxyProxyTags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyTags;

ElasticloadbalancingproxyProxyTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.key">key</a></code> | <code>java.lang.String</code> | The key of the tag. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.value">value</a></code> | <code>java.lang.String</code> | The value of the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The key of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#key ElasticloadbalancingproxyProxy#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The value of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#value ElasticloadbalancingproxyProxy#value}

---

## Classes <a name="Classes" id="Classes"></a>

### ElasticloadbalancingproxyProxyAttributesList <a name="ElasticloadbalancingproxyProxyAttributesList" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyAttributesList;

new ElasticloadbalancingproxyProxyAttributesList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.get"></a>

```java
public ElasticloadbalancingproxyProxyAttributesOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.internalValue"></a>

```java
public IResolvable|java.util.List<ElasticloadbalancingproxyProxyAttributes> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>>

---


### ElasticloadbalancingproxyProxyAttributesOutputReference <a name="ElasticloadbalancingproxyProxyAttributesOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyAttributesOutputReference;

new ElasticloadbalancingproxyProxyAttributesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue"></a>

```java
public IResolvable|ElasticloadbalancingproxyProxyAttributes getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>

---


### ElasticloadbalancingproxyProxyAvailabilityZonesList <a name="ElasticloadbalancingproxyProxyAvailabilityZonesList" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyAvailabilityZonesList;

new ElasticloadbalancingproxyProxyAvailabilityZonesList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.get"></a>

```java
public ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference <a name="ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference;

new ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId">subnetId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId">zoneId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName">zoneName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones">ElasticloadbalancingproxyProxyAvailabilityZones</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `subnetId`<sup>Required</sup> <a name="subnetId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId"></a>

```java
public java.lang.String getSubnetId();
```

- *Type:* java.lang.String

---

##### `zoneId`<sup>Required</sup> <a name="zoneId" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId"></a>

```java
public java.lang.String getZoneId();
```

- *Type:* java.lang.String

---

##### `zoneName`<sup>Required</sup> <a name="zoneName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName"></a>

```java
public java.lang.String getZoneName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue"></a>

```java
public ElasticloadbalancingproxyProxyAvailabilityZones getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones">ElasticloadbalancingproxyProxyAvailabilityZones</a>

---


### ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference <a name="ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference;

new ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resetConfigurationBytes">resetConfigurationBytes</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetConfigurationBytes` <a name="resetConfigurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resetConfigurationBytes"></a>

```java
public void resetConfigurationBytes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytesInput">configurationBytesInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes">configurationBytes</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `configurationBytesInput`<sup>Optional</sup> <a name="configurationBytesInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytesInput"></a>

```java
public java.lang.String getConfigurationBytesInput();
```

- *Type:* java.lang.String

---

##### `configurationBytes`<sup>Required</sup> <a name="configurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes"></a>

```java
public java.lang.String getConfigurationBytes();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue"></a>

```java
public IResolvable|ElasticloadbalancingproxyProxyConfigurationArchive getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

---


### ElasticloadbalancingproxyProxyConfigurationFileOutputReference <a name="ElasticloadbalancingproxyProxyConfigurationFileOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference;

new ElasticloadbalancingproxyProxyConfigurationFileOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resetConfigurationBytes">resetConfigurationBytes</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetConfigurationBytes` <a name="resetConfigurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resetConfigurationBytes"></a>

```java
public void resetConfigurationBytes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytesInput">configurationBytesInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes">configurationBytes</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `configurationBytesInput`<sup>Optional</sup> <a name="configurationBytesInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytesInput"></a>

```java
public java.lang.String getConfigurationBytesInput();
```

- *Type:* java.lang.String

---

##### `configurationBytes`<sup>Required</sup> <a name="configurationBytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes"></a>

```java
public java.lang.String getConfigurationBytes();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue"></a>

```java
public IResolvable|ElasticloadbalancingproxyProxyConfigurationFile getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

---


### ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference <a name="ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference;

new ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash">configArchiveHash</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt">configArchiveLastUpdatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash">configFileHash</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt">configFileLastUpdatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata">ElasticloadbalancingproxyProxyConfigurationMetadata</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `configArchiveHash`<sup>Required</sup> <a name="configArchiveHash" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash"></a>

```java
public java.lang.String getConfigArchiveHash();
```

- *Type:* java.lang.String

---

##### `configArchiveLastUpdatedAt`<sup>Required</sup> <a name="configArchiveLastUpdatedAt" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt"></a>

```java
public java.lang.String getConfigArchiveLastUpdatedAt();
```

- *Type:* java.lang.String

---

##### `configFileHash`<sup>Required</sup> <a name="configFileHash" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash"></a>

```java
public java.lang.String getConfigFileHash();
```

- *Type:* java.lang.String

---

##### `configFileLastUpdatedAt`<sup>Required</sup> <a name="configFileLastUpdatedAt" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt"></a>

```java
public java.lang.String getConfigFileLastUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue"></a>

```java
public ElasticloadbalancingproxyProxyConfigurationMetadata getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata">ElasticloadbalancingproxyProxyConfigurationMetadata</a>

---


### ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference <a name="ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference;

new ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4AddressabilityInput">ipv4AddressabilityInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6AddressabilityInput">ipv6AddressabilityInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability">ipv4Addressability</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability">ipv6Addressability</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `ipv4AddressabilityInput`<sup>Optional</sup> <a name="ipv4AddressabilityInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4AddressabilityInput"></a>

```java
public java.lang.String getIpv4AddressabilityInput();
```

- *Type:* java.lang.String

---

##### `ipv6AddressabilityInput`<sup>Optional</sup> <a name="ipv6AddressabilityInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6AddressabilityInput"></a>

```java
public java.lang.String getIpv6AddressabilityInput();
```

- *Type:* java.lang.String

---

##### `ipv4Addressability`<sup>Required</sup> <a name="ipv4Addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability"></a>

```java
public java.lang.String getIpv4Addressability();
```

- *Type:* java.lang.String

---

##### `ipv6Addressability`<sup>Required</sup> <a name="ipv6Addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability"></a>

```java
public java.lang.String getIpv6Addressability();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue"></a>

```java
public IResolvable|ElasticloadbalancingproxyProxyIpAddressingConfiguration getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---


### ElasticloadbalancingproxyProxyTagsList <a name="ElasticloadbalancingproxyProxyTagsList" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyTagsList;

new ElasticloadbalancingproxyProxyTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.get"></a>

```java
public ElasticloadbalancingproxyProxyTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<ElasticloadbalancingproxyProxyTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>>

---


### ElasticloadbalancingproxyProxyTagsOutputReference <a name="ElasticloadbalancingproxyProxyTagsOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.elasticloadbalancingproxy_proxy.ElasticloadbalancingproxyProxyTagsOutputReference;

new ElasticloadbalancingproxyProxyTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|ElasticloadbalancingproxyProxyTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>

---



