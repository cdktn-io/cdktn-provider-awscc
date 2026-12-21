# `elasticloadbalancingproxyProxy` Submodule <a name="`elasticloadbalancingproxyProxy` Submodule" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ElasticloadbalancingproxyProxy <a name="ElasticloadbalancingproxyProxy" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy awscc_elasticloadbalancingproxy_proxy}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  ip_addressing_configuration: ElasticloadbalancingproxyProxyIpAddressingConfiguration,
  name: str,
  proxy_version: str,
  role_arn: str,
  security_groups: typing.List[str],
  subnets: typing.List[str],
  type: str,
  attributes: IResolvable | typing.List[ElasticloadbalancingproxyProxyAttributes] = None,
  configuration_archive: ElasticloadbalancingproxyProxyConfigurationArchive = None,
  configuration_file: ElasticloadbalancingproxyProxyConfigurationFile = None,
  customer_kms_key_arn: str = None,
  tags: IResolvable | typing.List[ElasticloadbalancingproxyProxyTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.ipAddressingConfiguration">ip_addressing_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.name">name</a></code> | <code>str</code> | The name of the proxy. The name must be unique within your account for the Region. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.proxyVersion">proxy_version</a></code> | <code>str</code> | The version of the proxy software to run. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.roleArn">role_arn</a></code> | <code>str</code> | The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.securityGroups">security_groups</a></code> | <code>typing.List[str]</code> | The IDs of the security groups associated with the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.subnets">subnets</a></code> | <code>typing.List[str]</code> | The IDs of the subnets the proxy is deployed into. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.type">type</a></code> | <code>str</code> | The type of the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.attributes">attributes</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>]</code> | The configurable attributes of the proxy, as a list of key-value pairs. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.configurationArchive">configuration_archive</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.configurationFile">configuration_file</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | The configuration file for the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.customerKmsKeyArn">customer_kms_key_arn</a></code> | <code>str</code> | The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>]</code> | The tags assigned to the proxy. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `ip_addressing_configuration`<sup>Required</sup> <a name="ip_addressing_configuration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.ipAddressingConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ip_addressing_configuration ElasticloadbalancingproxyProxy#ip_addressing_configuration}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.name"></a>

- *Type:* str

The name of the proxy. The name must be unique within your account for the Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#name ElasticloadbalancingproxyProxy#name}

---

##### `proxy_version`<sup>Required</sup> <a name="proxy_version" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.proxyVersion"></a>

- *Type:* str

The version of the proxy software to run.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#proxy_version ElasticloadbalancingproxyProxy#proxy_version}

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.roleArn"></a>

- *Type:* str

The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services.

The role's trust policy must allow the ELB for Envoy service to assume the role.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#role_arn ElasticloadbalancingproxyProxy#role_arn}

---

##### `security_groups`<sup>Required</sup> <a name="security_groups" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.securityGroups"></a>

- *Type:* typing.List[str]

The IDs of the security groups associated with the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#security_groups ElasticloadbalancingproxyProxy#security_groups}

---

##### `subnets`<sup>Required</sup> <a name="subnets" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.subnets"></a>

- *Type:* typing.List[str]

The IDs of the subnets the proxy is deployed into.

All subnets must belong to the same VPC and must be in distinct Availability Zones.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#subnets ElasticloadbalancingproxyProxy#subnets}

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.type"></a>

- *Type:* str

The type of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#type ElasticloadbalancingproxyProxy#type}

---

##### `attributes`<sup>Optional</sup> <a name="attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.attributes"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>]

The configurable attributes of the proxy, as a list of key-value pairs.

Attributes you omit are set to their service-assigned defaults, and removing one from your template resets it to its default. Some attributes can be set only at creation; changing one afterward fails and leaves the proxy unchanged. The AWS WAF setup is one such create-time choice: no web ACL is attached unless you set waf.web_acl_arn at creation to a web ACL you own.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#attributes ElasticloadbalancingproxyProxy#attributes}

---

##### `configuration_archive`<sup>Optional</sup> <a name="configuration_archive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.configurationArchive"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_archive ElasticloadbalancingproxyProxy#configuration_archive}

---

##### `configuration_file`<sup>Optional</sup> <a name="configuration_file" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.configurationFile"></a>

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

The configuration file for the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_file ElasticloadbalancingproxyProxy#configuration_file}

---

##### `customer_kms_key_arn`<sup>Optional</sup> <a name="customer_kms_key_arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.customerKmsKeyArn"></a>

- *Type:* str

The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration.

Omit it to use a key owned by the service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#customer_kms_key_arn ElasticloadbalancingproxyProxy#customer_kms_key_arn}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>]

The tags assigned to the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#tags ElasticloadbalancingproxyProxy#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putAttributes">put_attributes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationArchive">put_configuration_archive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationFile">put_configuration_file</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration">put_ip_addressing_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetAttributes">reset_attributes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationArchive">reset_configuration_archive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationFile">reset_configuration_file</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetCustomerKmsKeyArn">reset_customer_kms_key_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_attributes` <a name="put_attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putAttributes"></a>

```python
def put_attributes(
  value: IResolvable | typing.List[ElasticloadbalancingproxyProxyAttributes]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putAttributes.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>]

---

##### `put_configuration_archive` <a name="put_configuration_archive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationArchive"></a>

```python
def put_configuration_archive(
  configuration_bytes: str = None
) -> None
```

###### `configuration_bytes`<sup>Optional</sup> <a name="configuration_bytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationArchive.parameter.configurationBytes"></a>

- *Type:* str

The base64-encoded contents of the proxy configuration archive.

The decoded contents must be a valid ZIP archive with at least one entry. The archive can be at most 10 MB (10,485,760 bytes), with at most 50 entries and at most 50 MB (52,428,800 bytes) of uncompressed content.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes ElasticloadbalancingproxyProxy#configuration_bytes}

---

##### `put_configuration_file` <a name="put_configuration_file" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationFile"></a>

```python
def put_configuration_file(
  configuration_bytes: str = None
) -> None
```

###### `configuration_bytes`<sup>Optional</sup> <a name="configuration_bytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putConfigurationFile.parameter.configurationBytes"></a>

- *Type:* str

The base64-encoded contents of the proxy configuration file.

The decoded contents must be a valid Envoy bootstrap configuration for the requested proxy version, and can be at most 128 KB (131,072 bytes).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes ElasticloadbalancingproxyProxy#configuration_bytes}

---

##### `put_ip_addressing_configuration` <a name="put_ip_addressing_configuration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration"></a>

```python
def put_ip_addressing_configuration(
  ipv4_addressability: str,
  ipv6_addressability: str
) -> None
```

###### `ipv4_addressability`<sup>Required</sup> <a name="ipv4_addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration.parameter.ipv4Addressability"></a>

- *Type:* str

The IPv4 addressability of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_4_addressability ElasticloadbalancingproxyProxy#ipv_4_addressability}

---

###### `ipv6_addressability`<sup>Required</sup> <a name="ipv6_addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putIpAddressingConfiguration.parameter.ipv6Addressability"></a>

- *Type:* str

The IPv6 addressability of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_6_addressability ElasticloadbalancingproxyProxy#ipv_6_addressability}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[ElasticloadbalancingproxyProxyTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>]

---

##### `reset_attributes` <a name="reset_attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetAttributes"></a>

```python
def reset_attributes() -> None
```

##### `reset_configuration_archive` <a name="reset_configuration_archive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationArchive"></a>

```python
def reset_configuration_archive() -> None
```

##### `reset_configuration_file` <a name="reset_configuration_file" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetConfigurationFile"></a>

```python
def reset_configuration_file() -> None
```

##### `reset_customer_kms_key_arn` <a name="reset_customer_kms_key_arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetCustomerKmsKeyArn"></a>

```python
def reset_customer_kms_key_arn() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a ElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isConstruct"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.is_construct(
  x: typing.Any
)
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

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformElement"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformResource"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a ElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the ElasticloadbalancingproxyProxy to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing ElasticloadbalancingproxyProxy that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the ElasticloadbalancingproxyProxy to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributes">attributes</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList">ElasticloadbalancingproxyProxyAttributesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.availabilityZones">availability_zones</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList">ElasticloadbalancingproxyProxyAvailabilityZonesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchive">configuration_archive</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFile">configuration_file</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference">ElasticloadbalancingproxyProxyConfigurationFileOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationMetadata">configuration_metadata</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dnsName">dns_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfiguration">ip_addressing_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList">ElasticloadbalancingproxyProxyTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.vpcId">vpc_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributesInput">attributes_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchiveInput">configuration_archive_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFileInput">configuration_file_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArnInput">customer_kms_key_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfigurationInput">ip_addressing_configuration_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersionInput">proxy_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArnInput">role_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroupsInput">security_groups_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnetsInput">subnets_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArn">customer_kms_key_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersion">proxy_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArn">role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroups">security_groups</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnets">subnets</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.type">type</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `attributes`<sup>Required</sup> <a name="attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributes"></a>

```python
attributes: ElasticloadbalancingproxyProxyAttributesList
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList">ElasticloadbalancingproxyProxyAttributesList</a>

---

##### `availability_zones`<sup>Required</sup> <a name="availability_zones" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.availabilityZones"></a>

```python
availability_zones: ElasticloadbalancingproxyProxyAvailabilityZonesList
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList">ElasticloadbalancingproxyProxyAvailabilityZonesList</a>

---

##### `configuration_archive`<sup>Required</sup> <a name="configuration_archive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchive"></a>

```python
configuration_archive: ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a>

---

##### `configuration_file`<sup>Required</sup> <a name="configuration_file" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFile"></a>

```python
configuration_file: ElasticloadbalancingproxyProxyConfigurationFileOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference">ElasticloadbalancingproxyProxyConfigurationFileOutputReference</a>

---

##### `configuration_metadata`<sup>Required</sup> <a name="configuration_metadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationMetadata"></a>

```python
configuration_metadata: ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `dns_name`<sup>Required</sup> <a name="dns_name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.dnsName"></a>

```python
dns_name: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `ip_addressing_configuration`<sup>Required</sup> <a name="ip_addressing_configuration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfiguration"></a>

```python
ip_addressing_configuration: ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a>

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tags"></a>

```python
tags: ElasticloadbalancingproxyProxyTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList">ElasticloadbalancingproxyProxyTagsList</a>

---

##### `vpc_id`<sup>Required</sup> <a name="vpc_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.vpcId"></a>

```python
vpc_id: str
```

- *Type:* str

---

##### `attributes_input`<sup>Optional</sup> <a name="attributes_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.attributesInput"></a>

```python
attributes_input: IResolvable | typing.List[ElasticloadbalancingproxyProxyAttributes]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>]

---

##### `configuration_archive_input`<sup>Optional</sup> <a name="configuration_archive_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationArchiveInput"></a>

```python
configuration_archive_input: IResolvable | ElasticloadbalancingproxyProxyConfigurationArchive
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

---

##### `configuration_file_input`<sup>Optional</sup> <a name="configuration_file_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.configurationFileInput"></a>

```python
configuration_file_input: IResolvable | ElasticloadbalancingproxyProxyConfigurationFile
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

---

##### `customer_kms_key_arn_input`<sup>Optional</sup> <a name="customer_kms_key_arn_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArnInput"></a>

```python
customer_kms_key_arn_input: str
```

- *Type:* str

---

##### `ip_addressing_configuration_input`<sup>Optional</sup> <a name="ip_addressing_configuration_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.ipAddressingConfigurationInput"></a>

```python
ip_addressing_configuration_input: IResolvable | ElasticloadbalancingproxyProxyIpAddressingConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `proxy_version_input`<sup>Optional</sup> <a name="proxy_version_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersionInput"></a>

```python
proxy_version_input: str
```

- *Type:* str

---

##### `role_arn_input`<sup>Optional</sup> <a name="role_arn_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArnInput"></a>

```python
role_arn_input: str
```

- *Type:* str

---

##### `security_groups_input`<sup>Optional</sup> <a name="security_groups_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroupsInput"></a>

```python
security_groups_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `subnets_input`<sup>Optional</sup> <a name="subnets_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnetsInput"></a>

```python
subnets_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[ElasticloadbalancingproxyProxyTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>]

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `customer_kms_key_arn`<sup>Required</sup> <a name="customer_kms_key_arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.customerKmsKeyArn"></a>

```python
customer_kms_key_arn: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `proxy_version`<sup>Required</sup> <a name="proxy_version" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.proxyVersion"></a>

```python
proxy_version: str
```

- *Type:* str

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

---

##### `security_groups`<sup>Required</sup> <a name="security_groups" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.securityGroups"></a>

```python
security_groups: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `subnets`<sup>Required</sup> <a name="subnets" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.subnets"></a>

```python
subnets: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.type"></a>

```python
type: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxy.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### ElasticloadbalancingproxyProxyAttributes <a name="ElasticloadbalancingproxyProxyAttributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.key">key</a></code> | <code>str</code> | The name of the attribute. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.value">value</a></code> | <code>str</code> | The value of the attribute. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.key"></a>

```python
key: str
```

- *Type:* str

The name of the attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#key ElasticloadbalancingproxyProxy#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes.property.value"></a>

```python
value: str
```

- *Type:* str

The value of the attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#value ElasticloadbalancingproxyProxy#value}

---

### ElasticloadbalancingproxyProxyAvailabilityZones <a name="ElasticloadbalancingproxyProxyAvailabilityZones" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones()
```


### ElasticloadbalancingproxyProxyConfig <a name="ElasticloadbalancingproxyProxyConfig" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  ip_addressing_configuration: ElasticloadbalancingproxyProxyIpAddressingConfiguration,
  name: str,
  proxy_version: str,
  role_arn: str,
  security_groups: typing.List[str],
  subnets: typing.List[str],
  type: str,
  attributes: IResolvable | typing.List[ElasticloadbalancingproxyProxyAttributes] = None,
  configuration_archive: ElasticloadbalancingproxyProxyConfigurationArchive = None,
  configuration_file: ElasticloadbalancingproxyProxyConfigurationFile = None,
  customer_kms_key_arn: str = None,
  tags: IResolvable | typing.List[ElasticloadbalancingproxyProxyTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.ipAddressingConfiguration">ip_addressing_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.name">name</a></code> | <code>str</code> | The name of the proxy. The name must be unique within your account for the Region. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.proxyVersion">proxy_version</a></code> | <code>str</code> | The version of the proxy software to run. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.roleArn">role_arn</a></code> | <code>str</code> | The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.securityGroups">security_groups</a></code> | <code>typing.List[str]</code> | The IDs of the security groups associated with the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.subnets">subnets</a></code> | <code>typing.List[str]</code> | The IDs of the subnets the proxy is deployed into. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.type">type</a></code> | <code>str</code> | The type of the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.attributes">attributes</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>]</code> | The configurable attributes of the proxy, as a list of key-value pairs. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationArchive">configuration_archive</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationFile">configuration_file</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | The configuration file for the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.customerKmsKeyArn">customer_kms_key_arn</a></code> | <code>str</code> | The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>]</code> | The tags assigned to the proxy. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `ip_addressing_configuration`<sup>Required</sup> <a name="ip_addressing_configuration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.ipAddressingConfiguration"></a>

```python
ip_addressing_configuration: ElasticloadbalancingproxyProxyIpAddressingConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ip_addressing_configuration ElasticloadbalancingproxyProxy#ip_addressing_configuration}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the proxy. The name must be unique within your account for the Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#name ElasticloadbalancingproxyProxy#name}

---

##### `proxy_version`<sup>Required</sup> <a name="proxy_version" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.proxyVersion"></a>

```python
proxy_version: str
```

- *Type:* str

The version of the proxy software to run.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#proxy_version ElasticloadbalancingproxyProxy#proxy_version}

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services.

The role's trust policy must allow the ELB for Envoy service to assume the role.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#role_arn ElasticloadbalancingproxyProxy#role_arn}

---

##### `security_groups`<sup>Required</sup> <a name="security_groups" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.securityGroups"></a>

```python
security_groups: typing.List[str]
```

- *Type:* typing.List[str]

The IDs of the security groups associated with the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#security_groups ElasticloadbalancingproxyProxy#security_groups}

---

##### `subnets`<sup>Required</sup> <a name="subnets" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.subnets"></a>

```python
subnets: typing.List[str]
```

- *Type:* typing.List[str]

The IDs of the subnets the proxy is deployed into.

All subnets must belong to the same VPC and must be in distinct Availability Zones.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#subnets ElasticloadbalancingproxyProxy#subnets}

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.type"></a>

```python
type: str
```

- *Type:* str

The type of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#type ElasticloadbalancingproxyProxy#type}

---

##### `attributes`<sup>Optional</sup> <a name="attributes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.attributes"></a>

```python
attributes: IResolvable | typing.List[ElasticloadbalancingproxyProxyAttributes]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>]

The configurable attributes of the proxy, as a list of key-value pairs.

Attributes you omit are set to their service-assigned defaults, and removing one from your template resets it to its default. Some attributes can be set only at creation; changing one afterward fails and leaves the proxy unchanged. The AWS WAF setup is one such create-time choice: no web ACL is attached unless you set waf.web_acl_arn at creation to a web ACL you own.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#attributes ElasticloadbalancingproxyProxy#attributes}

---

##### `configuration_archive`<sup>Optional</sup> <a name="configuration_archive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationArchive"></a>

```python
configuration_archive: ElasticloadbalancingproxyProxyConfigurationArchive
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_archive ElasticloadbalancingproxyProxy#configuration_archive}

---

##### `configuration_file`<sup>Optional</sup> <a name="configuration_file" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.configurationFile"></a>

```python
configuration_file: ElasticloadbalancingproxyProxyConfigurationFile
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

The configuration file for the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_file ElasticloadbalancingproxyProxy#configuration_file}

---

##### `customer_kms_key_arn`<sup>Optional</sup> <a name="customer_kms_key_arn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.customerKmsKeyArn"></a>

```python
customer_kms_key_arn: str
```

- *Type:* str

The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration.

Omit it to use a key owned by the service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#customer_kms_key_arn ElasticloadbalancingproxyProxy#customer_kms_key_arn}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[ElasticloadbalancingproxyProxyTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>]

The tags assigned to the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#tags ElasticloadbalancingproxyProxy#tags}

---

### ElasticloadbalancingproxyProxyConfigurationArchive <a name="ElasticloadbalancingproxyProxyConfigurationArchive" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive(
  configuration_bytes: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive.property.configurationBytes">configuration_bytes</a></code> | <code>str</code> | The base64-encoded contents of the proxy configuration archive. |

---

##### `configuration_bytes`<sup>Optional</sup> <a name="configuration_bytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive.property.configurationBytes"></a>

```python
configuration_bytes: str
```

- *Type:* str

The base64-encoded contents of the proxy configuration archive.

The decoded contents must be a valid ZIP archive with at least one entry. The archive can be at most 10 MB (10,485,760 bytes), with at most 50 entries and at most 50 MB (52,428,800 bytes) of uncompressed content.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes ElasticloadbalancingproxyProxy#configuration_bytes}

---

### ElasticloadbalancingproxyProxyConfigurationFile <a name="ElasticloadbalancingproxyProxyConfigurationFile" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile(
  configuration_bytes: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile.property.configurationBytes">configuration_bytes</a></code> | <code>str</code> | The base64-encoded contents of the proxy configuration file. |

---

##### `configuration_bytes`<sup>Optional</sup> <a name="configuration_bytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile.property.configurationBytes"></a>

```python
configuration_bytes: str
```

- *Type:* str

The base64-encoded contents of the proxy configuration file.

The decoded contents must be a valid Envoy bootstrap configuration for the requested proxy version, and can be at most 128 KB (131,072 bytes).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes ElasticloadbalancingproxyProxy#configuration_bytes}

---

### ElasticloadbalancingproxyProxyConfigurationMetadata <a name="ElasticloadbalancingproxyProxyConfigurationMetadata" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata()
```


### ElasticloadbalancingproxyProxyIpAddressingConfiguration <a name="ElasticloadbalancingproxyProxyIpAddressingConfiguration" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration(
  ipv4_addressability: str,
  ipv6_addressability: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv4Addressability">ipv4_addressability</a></code> | <code>str</code> | The IPv4 addressability of the proxy. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv6Addressability">ipv6_addressability</a></code> | <code>str</code> | The IPv6 addressability of the proxy. |

---

##### `ipv4_addressability`<sup>Required</sup> <a name="ipv4_addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv4Addressability"></a>

```python
ipv4_addressability: str
```

- *Type:* str

The IPv4 addressability of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_4_addressability ElasticloadbalancingproxyProxy#ipv_4_addressability}

---

##### `ipv6_addressability`<sup>Required</sup> <a name="ipv6_addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration.property.ipv6Addressability"></a>

```python
ipv6_addressability: str
```

- *Type:* str

The IPv6 addressability of the proxy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_6_addressability ElasticloadbalancingproxyProxy#ipv_6_addressability}

---

### ElasticloadbalancingproxyProxyTags <a name="ElasticloadbalancingproxyProxyTags" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.key">key</a></code> | <code>str</code> | The key of the tag. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.value">value</a></code> | <code>str</code> | The value of the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.key"></a>

```python
key: str
```

- *Type:* str

The key of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#key ElasticloadbalancingproxyProxy#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags.property.value"></a>

```python
value: str
```

- *Type:* str

The value of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#value ElasticloadbalancingproxyProxy#value}

---

## Classes <a name="Classes" id="Classes"></a>

### ElasticloadbalancingproxyProxyAttributesList <a name="ElasticloadbalancingproxyProxyAttributesList" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> ElasticloadbalancingproxyProxyAttributesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[ElasticloadbalancingproxyProxyAttributes]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>]

---


### ElasticloadbalancingproxyProxyAttributesOutputReference <a name="ElasticloadbalancingproxyProxyAttributesOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ElasticloadbalancingproxyProxyAttributes
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAttributes">ElasticloadbalancingproxyProxyAttributes</a>

---


### ElasticloadbalancingproxyProxyAvailabilityZonesList <a name="ElasticloadbalancingproxyProxyAvailabilityZonesList" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference <a name="ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId">subnet_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId">zone_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName">zone_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones">ElasticloadbalancingproxyProxyAvailabilityZones</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `subnet_id`<sup>Required</sup> <a name="subnet_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId"></a>

```python
subnet_id: str
```

- *Type:* str

---

##### `zone_id`<sup>Required</sup> <a name="zone_id" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId"></a>

```python
zone_id: str
```

- *Type:* str

---

##### `zone_name`<sup>Required</sup> <a name="zone_name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName"></a>

```python
zone_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue"></a>

```python
internal_value: ElasticloadbalancingproxyProxyAvailabilityZones
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyAvailabilityZones">ElasticloadbalancingproxyProxyAvailabilityZones</a>

---


### ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference <a name="ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resetConfigurationBytes">reset_configuration_bytes</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_configuration_bytes` <a name="reset_configuration_bytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resetConfigurationBytes"></a>

```python
def reset_configuration_bytes() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytesInput">configuration_bytes_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes">configuration_bytes</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `configuration_bytes_input`<sup>Optional</sup> <a name="configuration_bytes_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytesInput"></a>

```python
configuration_bytes_input: str
```

- *Type:* str

---

##### `configuration_bytes`<sup>Required</sup> <a name="configuration_bytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes"></a>

```python
configuration_bytes: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ElasticloadbalancingproxyProxyConfigurationArchive
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationArchive">ElasticloadbalancingproxyProxyConfigurationArchive</a>

---


### ElasticloadbalancingproxyProxyConfigurationFileOutputReference <a name="ElasticloadbalancingproxyProxyConfigurationFileOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resetConfigurationBytes">reset_configuration_bytes</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_configuration_bytes` <a name="reset_configuration_bytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.resetConfigurationBytes"></a>

```python
def reset_configuration_bytes() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytesInput">configuration_bytes_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes">configuration_bytes</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `configuration_bytes_input`<sup>Optional</sup> <a name="configuration_bytes_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytesInput"></a>

```python
configuration_bytes_input: str
```

- *Type:* str

---

##### `configuration_bytes`<sup>Required</sup> <a name="configuration_bytes" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes"></a>

```python
configuration_bytes: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ElasticloadbalancingproxyProxyConfigurationFile
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationFile">ElasticloadbalancingproxyProxyConfigurationFile</a>

---


### ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference <a name="ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash">config_archive_hash</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt">config_archive_last_updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash">config_file_hash</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt">config_file_last_updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata">ElasticloadbalancingproxyProxyConfigurationMetadata</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `config_archive_hash`<sup>Required</sup> <a name="config_archive_hash" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash"></a>

```python
config_archive_hash: str
```

- *Type:* str

---

##### `config_archive_last_updated_at`<sup>Required</sup> <a name="config_archive_last_updated_at" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt"></a>

```python
config_archive_last_updated_at: str
```

- *Type:* str

---

##### `config_file_hash`<sup>Required</sup> <a name="config_file_hash" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash"></a>

```python
config_file_hash: str
```

- *Type:* str

---

##### `config_file_last_updated_at`<sup>Required</sup> <a name="config_file_last_updated_at" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt"></a>

```python
config_file_last_updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue"></a>

```python
internal_value: ElasticloadbalancingproxyProxyConfigurationMetadata
```

- *Type:* <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyConfigurationMetadata">ElasticloadbalancingproxyProxyConfigurationMetadata</a>

---


### ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference <a name="ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4AddressabilityInput">ipv4_addressability_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6AddressabilityInput">ipv6_addressability_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability">ipv4_addressability</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability">ipv6_addressability</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `ipv4_addressability_input`<sup>Optional</sup> <a name="ipv4_addressability_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4AddressabilityInput"></a>

```python
ipv4_addressability_input: str
```

- *Type:* str

---

##### `ipv6_addressability_input`<sup>Optional</sup> <a name="ipv6_addressability_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6AddressabilityInput"></a>

```python
ipv6_addressability_input: str
```

- *Type:* str

---

##### `ipv4_addressability`<sup>Required</sup> <a name="ipv4_addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability"></a>

```python
ipv4_addressability: str
```

- *Type:* str

---

##### `ipv6_addressability`<sup>Required</sup> <a name="ipv6_addressability" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability"></a>

```python
ipv6_addressability: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ElasticloadbalancingproxyProxyIpAddressingConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyIpAddressingConfiguration">ElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---


### ElasticloadbalancingproxyProxyTagsList <a name="ElasticloadbalancingproxyProxyTagsList" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> ElasticloadbalancingproxyProxyTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[ElasticloadbalancingproxyProxyTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>]

---


### ElasticloadbalancingproxyProxyTagsOutputReference <a name="ElasticloadbalancingproxyProxyTagsOutputReference" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import elasticloadbalancingproxy_proxy

elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ElasticloadbalancingproxyProxyTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.elasticloadbalancingproxyProxy.ElasticloadbalancingproxyProxyTags">ElasticloadbalancingproxyProxyTags</a>

---



