---
title: "A Vulnerability in the Google Play Protect Security Scanning Process"
description: "A research article examining the presumed APK scanning mechanism and a security flaw observed at the time of writing."
date: "2025-05-14"
tags: ["Android security", "Play Protect", "Research"]
lang: "en"
kind: "Full article"
source: "https://t.me/aioooir"
pdf: "articles/google-play-protect-scanning/original.pdf"
---

**Author: Mahdi Karzari** · Date of writing: May 14, 2025 (24 Ordibehesht 1404) · Original document: 12 pages.

**Research supervisor:** Milad Kahsari-Alhadi · **Document version:** v1.0.0 · **Publisher:** Ai000 Cybernetics QLab.

> This is the English translation of the published article adapted for the web. The text and figures are derived from the source document; repeated page numbers and headers have been omitted. The original Persian PDF is available for exact comparison of the text, tables, and figures. The assessments and claims reflect the time of writing.

![Original article cover illustration](../../assets/articles/google-play-protect-scanning/page-01-figure-01.webp)

## Abstract

This article examines a vulnerability in Google Play Protect that may disrupt the detection of malware in APK files. The flaw could cause an infected file to be classified as benign without in-depth examination or thorough scanning, allowing it to be installed readily on a victim's device. The author's principal objective in presenting this article is to raise awareness among Android developers and security teams about identifying and addressing such weaknesses, helping prevent potential attacks.

## Problem Description

Google Play Protect, one of the primary security mechanisms of the Android operating system, is responsible for protecting users' devices against malicious applications. By scanning APK files and analyzing application behavior, the system attempts to identify and block security threats.

However, a notable issue in this mechanism is the presence of a specific vulnerability that can lead to incorrect classification of malicious files. This issue arises when detection algorithms fail for technical or logical reasons instead of performing accurate analysis. For example, minor changes to the structure of an APK file or the use of obfuscation techniques may cause Google Play Protect to classify a malicious file as benign.

This vulnerability could allow attackers to introduce malware capable of bypassing security mechanisms onto a victim's device without detection. Consequently, users become vulnerable to security threats such as the theft of sensitive data, espionage, and remote control. The purpose of describing this problem is to emphasize the importance of identifying and remediating this type of weakness and providing effective solutions to improve the security of Android devices.

## Google Play Security Protection

To understand how the disruption occurs, we must first examine the mechanism used by Google Play Protect to detect malware. Because this system is not part of the Android Open Source Project (AOSP) and is one of Google's proprietary products, it is not open source and its operation is not entirely transparent. The following description is therefore based on empirical analysis and observations.

### Presumed Google Play Protect Detection Workflow

To understand the issue of malware misclassification by Google Play Protect more precisely, we need to examine the structure and operational stages of this security system. This section describes the workings of Google Play Protect in detail and presents its constituent stages from a technical perspective.

### Initial Application File Hash Check

The first step in the operation of Google Play Protect is to compare the hash of the APK file against a database containing hashes of known malware. Because this approach is fast and inexpensive, it constitutes the system's first line of defense. The process consists of the following stages:

1. **Extraction of the file hash:**
   - The system first computes the APK file hash using an algorithm such as SHA-256.

2. **Comparison against the blocklist:**
   - The resulting hash is compared against a database of known malicious hashes.

3. **Response:**
   - If a match is found, the file is immediately blocked as malware.
   - If no match is found, the process proceeds to the next stage.

*Original document terminology: Google Play Protect; Android Open Source Project; open source.*

### Checking the Package Name Against the Blocklist

At this stage, the package name of the APK file is examined. A package name serves as a unique identifier for each application and can be useful for identifying known malware. The check proceeds as follows:

- **Blocklist matching:**
  - If the package name appears on the blocklist, installation is blocked and a warning is issued. Otherwise, the next stage begins.
- **Response to package-renaming attacks:**
  - If the package name has been changed, the file undergoes deeper analysis.

### Checking the Application Signing Public Key

This stage verifies the validity of the APK file's digital signature. Digital signatures help Google establish whether an application has been published by a trusted developer. The check consists of the following stages:

1. **Signature verification and comparison against allowlists or blocklists:**
   - Allowlisted signature: the application is likely to be trusted, and simpler checks are performed.
   - Blocklisted signature: the application is blocked immediately.
   - Unknown signature: Google recommends that the user scan the application before installation.

2. **Final decision:**
   - If the signature is accepted, the AndroidManifest.xml file is examined.

*Original document terminology: package name; blacklist; public key signature.*

### Analysis of AndroidManifest.xml

At this stage, Google Play Protect examines the AndroidManifest.xml file to evaluate the application's permissions, services, and attributes. This file contains essential information concerning application behavior. The following elements are examined:

- **Sensitive permissions:**
  - Permissions such as access to SMS messages, calls, the camera, or user data are checked.
  - If high-risk permissions are observed, a warning is issued.
- **Services and activities:**
  - The behavior of potentially dangerous services and activities is analyzed.
- **Compatibility with older Android versions:**
  - The target SDK level is checked for alignment with security best practices.

### In-Depth Scanning (If Necessary)

If suspicious behavior is detected during the preceding stages, Google Play Protect performs a deeper scan. This stage requires comprehensive analysis of the APK file and consists of the following steps:

1. **Static analysis:**
   - Decompiling the APK and examining the structure of its DEX files to identify classes and methods that may contain dangerous code.

2. **Component behavior analysis:**
   - Evaluating activities, services, and broadcast receivers to identify suspicious behavior.

3. **Malware pattern detection:**
   - Comparing code against known malware signatures.

*Original document terminology: static analysis.*

![Figure 1. Dialog displayed by Google Play Protect after identifying a malicious application](../../assets/articles/google-play-protect-scanning/page-08-figure-01.webp)

*Figure 1. Dialog displayed by Google Play Protect after identifying a malicious application.*

## Potential Weaknesses in the Security Protection Mechanism

Potential weaknesses in Google's security protection mechanism include, but are not limited to, the points listed below. Further investigations may reveal additional issues with this service.

1. **Inability to detect obfuscation techniques:**
   - Many malicious applications employ advanced code obfuscation methods that make static analysis difficult.

2. **Excessive reliance on databases:**
   - New and previously unknown applications may evade detection.

3. **Limitations of dynamic analysis:**
   - Because this type of analysis is costly, it is performed on a limited basis.

## Examining the Observed Method of Disrupting Application Scanning

APK files are ZIP archives with a different file format designation and should therefore be considered in terms of their ZIP structure. A closer examination of the stages that Google Play Protect performs to analyze the behavior of an APK file makes it clear that extracting the APK contents is a prerequisite for beginning the examination. The article argues that if Google Play Protect cannot extract the APK contents for any reason, or crashes during the process, a malicious APK may be treated as benign.

### Central Directory Headers in the ZIP File Format

Central directory headers (CEN headers) in ZIP archives form part of the file structure that stores centralized information about all files and directories within the archive. They are located near the end of the ZIP file and contain metadata such as filenames, original and compressed sizes, compression algorithms, file creation dates and times, access flags, and the locations of files in the compressed data section. ZIP readers use these headers to list archive contents quickly and extract specific files without rereading the entire archive.

![Figure 2. Layout of CEN header fields in a ZIP file](../../assets/articles/google-play-protect-scanning/page-09-figure-01.webp)

*Figure 2. Layout of CEN header fields in a ZIP file.*

### Modification of the Bit Flag Field

The bit flag field in ZIP CEN headers is a two-byte field in which each bit represents a particular attribute or setting associated with the file or the compression process. It provides information about how the compressed data should be processed and helps ZIP extraction tools behave correctly when extracting files.

To analyze the bit flag, its two-byte value is represented as 16 bits and examined from the least significant bit. The first bit from the right indicates whether the file is encrypted. A value of 0 indicates that the file is not encrypted, whereas a value of 1 indicates that it is encrypted, regardless of the encryption method.

Since an APK is also a ZIP file, the bit flag of its entries can be changed to indicate that their contents are encrypted. When this modification is reflected in the CEN headers of the files, including AndroidManifest.xml, ZIP extraction tools report that the file is encrypted when attempting to extract the APK contents, even though no actual encryption has been applied to those files.

![Figure 3. WinRAR identifies all files in the APK as encrypted](../../assets/articles/google-play-protect-scanning/page-10-figure-01.webp)

*Figure 3. WinRAR identifies all files in the APK as encrypted.*

### APK Scanning by Google Play Protect After the Modification

When the APK is installed on an Android device after the CEN headers have been edited and the file has been re-signed, the observed behavior is that Google Play Protect does not display a warning indicating that the file is dangerous, and the file is installed without issue. At the time of writing, this behavior had been tested on Android versions up to Android 15.

## Conclusion

By examining a potential security weakness in the Google Play Protect mechanism, this article has sought to highlight the importance of an accurate and comprehensive understanding of malware scanning and detection. As discussed, disruption of this system may cause malicious applications to be misclassified as benign software and create conditions for serious attacks. Raising awareness among security teams, Android developers, and the cybersecurity research community has therefore been one of the central objectives of this article. Alongside the discussion of disruption of the malware detection process, the article emphasizes that the disclosure of such information is not intended to facilitate abuse or undermine users' security.

Rather, the main objective is to increase awareness and thereby strengthen security infrastructure.

Finally, security should never be regarded as a static concept. With every new update or patch, attackers devise new methods for bypassing security systems. Google Play Protect's engineering team and other security companies are therefore expected to use researchers' reports to address potential gaps as promptly as possible and provide Android users with the highest possible level of security. Furthermore, developers' responsibility for obtaining and applying security updates plays an undeniable role in reducing malware-related risks.
