---
title: "KVM on Proxmox and cloud servers"
---

# KVM on Proxmox and cloud servers

At the end of this page your server has `/dev/kvm`, which every machine needs. Freshboot needs a processor from Intel or AMD. ARM servers can run the web app, not machines.

## Check the server

```bash
grep -cwE 'vmx|svm' /proc/cpuinfo
ls -l /dev/kvm
```

The first command prints the number of processor cores that can do virtualization. `0` means it is off or not there. The second has to show the file.

If the number is above 0 and the file is missing, load the module. Use `kvm_intel` on Intel and `kvm_amd` on AMD:

```bash
sudo modprobe kvm_intel
```

On a running Freshboot, this checks everything it needs, from KVM to disk speed:

```bash
docker exec freshboot freshboot-host check
```

The same checks are shown in the app under Systems.

## A server you can touch

Turn virtualization on in the firmware (BIOS) settings. Intel calls it VT-x or Intel Virtualization Technology, AMD calls it SVM Mode or AMD-V.

## A virtual machine on Proxmox

The virtual machine needs nested virtualization. On the Proxmox host, see if it is on. `Y` or `1` means it is:

```bash
cat /sys/module/kvm_intel/parameters/nested
cat /sys/module/kvm_amd/parameters/nested
```

Only one of the two files exists. If it says `N` or `0`, turn it on while no virtual machine runs. On Intel:

```bash
echo "options kvm-intel nested=Y" > /etc/modprobe.d/kvm-intel.conf
modprobe -r kvm_intel && modprobe kvm_intel
```

On AMD:

```bash
echo "options kvm-amd nested=1" > /etc/modprobe.d/kvm-amd.conf
modprobe -r kvm_amd && modprobe kvm_amd
```

Then give the virtual machine the processor type `host`, and start it again:

```bash
qm set 100 --cpu host
```

Use the id of your virtual machine in place of `100`. A virtual machine that uses nesting can't be moved to another Proxmox host while it runs. More in the [Proxmox wiki](https://pve.proxmox.com/wiki/Nested_Virtualization).

## Other hypervisors

- Hyper-V: with the virtual machine off, run `Set-VMProcessor -VMName <name> -ExposeVirtualizationExtensions $true`. See [Microsoft's page](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/enable-nested-virtualization).
- VMware vSphere: turn on "Expose hardware assisted virtualization to the guest OS" in the processor settings of the virtual machine. See [Broadcom's page](https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-1/vsphere-virtual-machine-administration/configuring-virtual-machine-hardware/configure-virtual-machine-cpu-resources/expose-hardware-assisted-virtualization.html).

## Cloud servers

Checked against each provider's own docs in December 2026. Providers change this, so run the check above before you pay for a month.

| Provider      | Virtual servers                                                                | Where it says so                                                                                                   |
| ------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| AWS EC2       | Only some types, like M7i, M8i, C7i, C8i, R7i and R8i, and you turn it on      | [Nested virtualization](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/amazon-ec2-nested-virtualization.html) |
| Google Cloud  | Most Intel types and N4D. Not E2, not ARM, not other AMD types. You turn it on | [Overview](https://docs.cloud.google.com/compute/docs/instances/nested-virtualization/overview)                    |
| Azure         | Sizes whose page lists nested virtualization as supported, like the Dv5 series | [Dv5 series](https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/general-purpose/dv5-series)            |
| Hetzner Cloud | No                                                                             | [Server FAQ](https://docs.hetzner.com/cloud/servers/faq/)                                                          |

On AWS, turn it on for a stopped instance with its own core and thread count:

```bash
aws ec2 modify-instance-cpu-options --instance-id i-1234567890abcdef0 \
  --core-count 8 --threads-per-core 2 --nested-virtualization enabled
```

On Google Cloud, turn it on when you make the server:

```bash
gcloud compute instances create freshboot --enable-nested-virtualization --zone=us-central1-a
```

For DigitalOcean, Akamai (Linode), Vultr and Oracle Cloud we found no clear statement in their current docs. Make a small server, run the check, and delete it if the answer is no. A bare metal or dedicated server from any provider is a real computer and works when its processor can.

## When Docker says the device is missing

```txt
docker: Error response from daemon: error gathering device information while adding custom device "/dev/kvm": no such file or directory
```

Docker found no `/dev/kvm` on the server. Turn virtualization on as above. To start only the web app without machines, for example to use it with [extra hosts](/install/extra-hosts/), remove the `devices` lines.

Without the device the app itself says: "There is no /dev/kvm. Start the container with --device /dev/kvm, or load the kvm module of Linux".

## Windows is slow in a virtual machine

Freshboot warns when a virtual server uses the clock `kvm-clock`, which makes Windows machines slow. Look which clocks there are:

```bash
cat /sys/devices/system/clocksource/clocksource0/available_clocksource
```

If `tsc` is listed, use it:

```bash
echo tsc | sudo tee /sys/devices/system/clocksource/clocksource0/current_clocksource
```

This lasts until the next restart. To keep it, add `clocksource=tsc` to the kernel options of the server.

## Memory and disk

Every open machine claims its whole memory, plus 256 MB, or 768 MB for a phone. A part of the server's memory is always left free. When a machine does not fit, it waits in line and starts by itself when one closes.

This is how many machines fit when Linux and other programs use 1.2 GB:

| Memory of the server | 2 GB machines, like Debian 13 | 4 GB machines, like the others | Phones |
| -------------------- | ----------------------------- | ------------------------------ | ------ |
| 16 GB                | 5                             | 3                              | 2      |
| 32 GB                | 12                            | 6                              | 5      |

Each built system takes some gigabytes of disk, see [sizes](/systems/sizes/). Each open machine needs up to 4 GB more while it runs. Use an SSD with ext4 or XFS.
