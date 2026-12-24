---
title: "Android Permissions: A Comprehensive Technical Guide"
description: "A comprehensive examination of Android permissions, the access-control model, its evolution, permission request flows, and permission management libraries."
date: "2025-05-13"
tags: ["Android", "Permissions", "Development"]
lang: "en"
kind: "Full article"
source: "https://t.me/aioooir"
---

**Author: Mahdi Karzari** · Date of writing: May 13, 2025 (23 Ordibehesht 1404) · Original document: 34 pages.

**Research supervisor:** Milad Kahsari-Alhadi · **Document version:** v1.0.0 · **Publisher:** Ai000 Cybernetics QLab.

> This is the English translation of the published article adapted for the web. The text and figures are derived from the source document; repeated page numbers and headers have been omitted. For exact comparison of the text, tables, and figures, consult the original document published by the publisher. The assessments and claims reflect the time of writing, not necessarily current Android API behavior.

![Original article cover illustration](../../assets/articles/android-permission-levels/page-01-figure-01.webp)

## Document Revision History

The table below lists the changes made to this document by each contributor, organized by date and identifying the material added, removed, or revised.

| Date | Version | Contributor | Description |
| --- | --- | --- | --- |
| May 10, 2025 (20 Ordibehesht 1404) | V0.1 | Mahdi Karzari | The contents of this document were authored by Mahdi Karzari on 20 Ordibehesht 1404. |
| May 13, 2025 (23 Ordibehesht 1404) | V1.0 | Arash Kamjoo | The material was reviewed and rewritten by Arash Kamjoo on 23 Ordibehesht 1404. This revision involved adding and removing material and changing the document's writing style. |

*Table 1. Document updates and revision history.*

## Introduction

In today's world, user security and privacy are among the most important priorities for software developers. In the Android operating system, permissions are the primary means of controlling applications' access to various device resources, such as the camera, microphone, location, and contact information. Proper management of these permissions not only improves system security but also provides a better user experience. With the continual evolution of Android and changes in privacy policies, the importance of permission requests and how they are managed has become increasingly apparent. This article provides an in-depth, comprehensive examination of Android permissions, analyzing important considerations concerning security, best practices, and existing challenges.

## The Importance of Permissions in Android

Android permissions are a fundamental means of managing applications' access to system resources and play a critical role in protecting user data and the overall security of the device. These permissions determine which parts of an application can access sensitive device data and resources, such as the camera, microphone, location, messages, or personal files. If access is not managed properly, or if unnecessary permissions are requested from users, security vulnerabilities may arise that attackers can exploit. Careful examination of permission requests and assessment of how permissions are used is essential because any error or weakness in this process can become a weak point in the system.

By establishing an access-control layer between applications and system resources, Android's permission management helps prevent unauthorized access and protect sensitive data. Since users may unknowingly grant applications permissions that are not essential to their actual functionality, clearly explaining the reasons for requesting permissions becomes even more important. Such transparency not only increases users' trust but also helps prevent unnecessary and potentially dangerous access. Especially in applications requesting access to sensitive resources such as location or calls, careful consideration and a thorough understanding of how these permissions are managed are essential to reduce security risks.

Throughout application design and development, all permission requests should be continually evaluated, and only the access that is genuinely necessary for application functionality should be requested. This process not only improves the security of the device and user information but also makes users more actively aware of the access they grant. Proper permission management in Android therefore serves as an important defensive layer, playing a key role in reducing security threats and protecting users' privacy.

### Objectives and Structure of This Article

This article aims to provide a comprehensive examination of permissions within the Android operating system, serving as a practical, technical reference for software engineers and Android application developers. It describes the Android permission process, the various permission types, and the use of each in detail so that developers can gain a deeper understanding of the system and use it more effectively in their applications.

Understanding and managing permissions correctly not only contributes to security and user privacy but also enables developers to obtain the greatest functionality and efficiency from their applications while requesting a minimum of permissions. By providing a practical, applicable guide, this article aims to help developers deliver a better user experience while adhering to security principles.

The article is structured to introduce the foundations and concepts of permissions, then examine their different types and how they can be requested and managed within application code. Finally, it presents best practices and key considerations for the optimal use of permissions and reduction of security risks. As a handbook, it is intended to be a valuable resource for any developer seeking a deeper understanding of Android permissions and their effective use in projects.

## Permissions in the Android Operating System

### Definition of Permissions

Android permissions authorize applications to access specific device resources and data, such as the camera, microphone, location, or contact information. This system is designed to protect users' security and privacy so that each application can access only resources for which it has been specifically authorized, with user approval where applicable.

## Types of Permissions in Android

Android permissions can broadly be divided into three main types, each with its own characteristics and uses.

### Normal Permissions

This type of permission is used to access resources or data that are not considered security-sensitive, such as internet access or user-interface settings. Normal permissions are granted automatically by the system and do not require user approval or a request to the user. These permissions are typically essential for the everyday functionality of applications and, because they do not have major security implications, do not require any corresponding intervention from the system.

### Dangerous Permissions

Dangerous permissions are used to access more sensitive data or resources that may affect the user's security or privacy, such as location, the camera, the microphone, or the user's messages. These permissions require user authorization and are requested from the system at runtime. If the user does not grant these permissions, the application cannot access the corresponding resources.

### Special Permissions

These permissions are used specifically for particular system or application functions. They are generally required to access special or potentially dangerous device capabilities, such as system settings, modifying device behavior, or resources governed by specific rules. Examples include access to system settings and authorization to install applications from external sources. Such permissions may be requested only under particular circumstances or by applications with special levels of access.

### History and Evolution of the Android Permission System

Android's permission system has undergone numerous changes and improvements over the years. These changes have largely been a response to security and privacy requirements, as well as efforts to improve the user experience and provide more precise control over application access. The following sections examine the evolution of the permission system across Android versions in detail.

### Early Android Versions (Before Android 6.0)

In early Android versions, the permission system was designed around a static model: all required permissions were displayed together during application installation, and the user had to approve them all. This approach meant that an application could request permissions for resources such as the camera or location even if it did not actually use those resources.

![Figure 1. All permissions requested together during installation](../../assets/articles/android-permission-levels/page-10-figure-01.webp)

*Figure 1. All permissions requested together during installation.*

### Android 6.0 (Marshmallow): Introduction of Runtime Permissions

In this version, the permission system changed significantly. Permission requests were no longer presented during installation. Instead, users were asked to grant the corresponding permission only when an application needed access to a sensitive resource. This change enabled users to approve only the access that was essential for an application.

![Figure 2. Individual permission requests while an application is running](../../assets/articles/android-permission-levels/page-11-figure-01.webp)

*Figure 2. Individual permission requests while an application is running.*

### Android 10 (Q) and Further Privacy Changes

The release of Android 10 (Q) introduced significant changes to permission management, particularly in relation to privacy. One of its most important features was the introduction of restrictions on background location access. In this version, applications could access location information while actively in use, unless the user had specifically granted permission to access location in the background. These changes reflected greater attention to user privacy and more precise control over sensitive data.

### Android 11 and 12: Additional Privacy Rules

Android 11 and 12 also introduced new features related to security and permissions. These versions imposed further restrictions on access to sensitive data and resources, particularly call, message, and media data.

Background permission management was also improved further, requiring applications to request specific permissions to access such resources.

Following these changes, up to the release of Android 15 at the time of writing, the author had not observed a substantial change in the permission request process within Android's architecture.

## Structure and Model of Android Permissions

Android's permission structure and model are designed to enable precise control over applications' access to system resources and sensitive user data. With the objective of protecting users' security and privacy, the system divides access into different categories and manages each differently according to its sensitivity. The Android permission model enables applications to request corresponding permissions only when they need particular resources. At the same time, it allows users to make informed decisions about which applications should have access to which resources. This system enables developers to design their applications more precisely and securely, while giving users greater freedom in managing the access they grant.

![Figure 3. Application response to a user's decision on whether to grant a permission](../../assets/articles/android-permission-levels/page-12-figure-01.webp)

*Figure 3. Application response to a user's decision on whether to grant a permission.*

### System-Level Permissions

System-level permissions in Android refer to permissions that give applications access to sensitive system resources or low-level device features. Such permissions are typically used for specialized administrative operations that require elevated levels of access, and are generally used by the system itself or by preinstalled and system applications. System-level permissions often have a higher security level and are typically granted only to applications that interact with the operating system or device hardware.

These permissions may involve access to device settings, alterations to the system structure, user management, or access to information and resources that are not generally available to ordinary applications. For example, the original document describes `android.permission.ACCESS_SUPERUSER` (access to root commands) and `android.permission.WRITE_SETTINGS` (access to system settings) as examples of system-level access allowing applications to make particular changes to the operating system.

![Figure 4. Request for root authorization through SuperUser](../../assets/articles/android-permission-levels/page-13-figure-01.webp)

*Figure 4. Request for root authorization through SuperUser.*

These types of permissions are generally granted by default to applications that need to interact with the operating system or device hardware, such as device-management applications, security applications, or system utilities. Because such permissions provide broader access, they must be used very carefully to avoid the risks associated with potential misuse.

## Android Permission Categories in Detail

In the Android operating system, permissions are grouped into several categories. Each is described separately in the sections below.

### Dangerous Permissions

Dangerous permissions in Android authorize applications to access sensitive device resources and data and can directly affect users' security or privacy. To prevent unauthorized access to personal information—including location, contacts, messages, the camera, and the microphone—these permissions require informed approval from the user. Android specifically distinguishes these permissions from normal permissions. Because access to such data can be sensitive for users, applications must obtain the user's consent when using these resources.

Dangerous permissions must be requested at runtime. This means that when an application needs access to a sensitive resource, the user is asked to grant the corresponding permission. This system provides users with more precise oversight of applications' access to their data. If a user denies a permission, the application cannot access the sensitive data, thereby effectively enhancing security and privacy.

The following table presents dangerous permissions and the purpose of each:

| Permission | Purpose |
| --- | --- |
| `android.permission.CAMERA` | Access to the device camera |
| `android.permission.ACCESS_FINE_LOCATION` | Access to precise device location |
| `android.permission.ACCESS_COARSE_LOCATION` | Access to approximate device location |
| `android.permission.RECORD_AUDIO` | Access to the device microphone |
| `android.permission.READ_CONTACTS` | Access to the device's contacts, including phone numbers, email addresses, and names |
| `android.permission.READ_SMS` | Access to all SMS messages stored on the device |
| `android.permission.SEND_SMS` | Permission to send SMS messages |
| `android.permission.READ_CALL_LOG` | Access to call history, including incoming and outgoing calls and call duration |
| `android.permission.WRITE_EXTERNAL_STORAGE` | Access to external device storage |
| `android.permission.GET_ACCOUNTS` | Access to accounts present on the device |

*Table 2. Dangerous permissions and their purposes.*

### Normal Permissions

Normal permissions in Android allow applications to access resources or data that are not considered security-sensitive and do not constitute a threat to the user's security or privacy. These permissions are typically granted automatically by the system without the need for user approval, because accessing these resources does not normally pose a threat to users' personal data.

Normal permissions are intended to provide access to resources such as internet connectivity, reading publicly available data, or using certain system features that do not require a higher level of security. For example, internet access and access to device audio settings are among the types of permissions that generally do not have a negative impact on the user's security or privacy according to the original article.

The following table lists the permissions categorized as normal in the original document and their respective purposes:

| Permission | Purpose |
| --- | --- |
| `android.permission.INTERNET` | Internet access |
| `android.permission.ACCESS_NETWORK_STATE` | Access to network state |
| `android.permission.ACCESS_WIFI_STATE` | Access to Wi-Fi state |
| `android.permission.VIBRATE` | Access to the device's vibration functionality |
| `android.permission.SET_TIME_ZONE` | Changing the time zone |
| `android.permission.SET_WALLPAPER` | Changing the wallpaper |
| `android.permission.READ_EXTERNAL_STORAGE` | Reading external storage |
| `android.permission.CHANGE_WIFI_STATE` | Enabling or disabling Wi-Fi |

*Table 3. Normal permissions and their purposes (the original document incorrectly labels the table "Dangerous permissions").*

### Special Permissions

Some Android permissions are specifically designed to provide access to sensitive capabilities or system resources. Because these permissions can significantly affect the security, privacy, and operation of a device, their use requires manual approval from the user. In other words, when an application requests access associated with these permissions, the user must navigate to device settings and manually enable the corresponding access.

Such permissions are typically used to access important system features such as full storage access, battery optimization, notification management, or the display of floating windows. Only applications with a specific, justified need for this access should use them.

### Full Storage Access

This permission allows applications to access all files and directories on the device's internal and external storage. Such access is essential for applications such as file managers and backup utilities.

However, it is sensitive because it can provide access to users' personal and confidential files, including documents, photos, and videos. If this access is misused, applications can inspect private data or even modify, delete, or transmit it externally. The user must therefore enable this access manually in the device settings.

### Battery Optimization Exemption

This permission allows applications to be exempted from battery optimization, enabling an application to run continuously in the background. It is intended for applications that need to run in the background, such as location-tracking applications or notification-delivery applications. If misused, however, this access can lead to excessive battery consumption and reduced battery life. This permission also requires manual approval from the user and is generally enabled through the device's battery settings.

### Floating Window Access

This permission allows applications to display their windows over other applications.

For example, messaging applications can use this permission to create floating windows for sending and receiving messages. This access is sensitive because an application that uses it improperly may display intrusive or deceptive windows that steal user information or disrupt the user experience. The user must enable this access manually through the device settings.

### Notification Settings Access

This permission allows applications to manage notifications and change their settings. Applications can use this access to personalize notifications for the user or modify notification priorities. If applications misuse this permission, they may send fraudulent notifications or hide important notifications.

This access also requires manual approval from the user and must be enabled through notification settings.

### Package Installation Access

This permission allows applications to install external applications (APKs). It is used by applications that need to install new applications, such as file managers or APK installers. Access to this permission is highly sensitive because applications could install malicious software or replace legitimate applications with infected software. For this reason, the user must enable such access manually through the device settings to preserve device security.

## Requesting Permissions in Application Code

To use any permission or access capability in Android, we must declare to the operating system that the application intends to use the corresponding permissions. The permissions are then requested, and after approval by the user and operating system, the application can make use of them. The following sections examine how permissions are declared and requested within the Android operating system.

### Declaring Permissions in AndroidManifest.xml

In Android, permissions must be declared to the operating system in the AndroidManifest.xml file. This file informs the Android system which permissions an application requires. Depending on the type of permission, additional runtime requests may also be necessary. To declare the intended permissions to the Android operating system, the relevant `<uses-permission>` elements are added to AndroidManifest.xml, as illustrated in the following example:

![Figure 5. Declaring required permissions in AndroidManifest.xml](../../assets/articles/android-permission-levels/page-18-figure-01.webp)

*Figure 5. Declaring required permissions in AndroidManifest.xml.*

### Requesting Runtime Permissions

For certain important and specific types of access, such as location, the camera, or the microphone, declaring the required access in AndroidManifest.xml is not sufficient. The application must also request these permissions separately from the user while it is running.

In Kotlin, runtime permission requests can be implemented in a straightforward and transparent manner. The following sections explain how to request runtime permissions in Kotlin in detail.

### Checking Permission Status

Before requesting any permission, first check whether the application has already been granted that permission.

If the permission has not been granted, it must be requested from the user. To check for this, the `checkSelfPermission()` method is used. If the required permission is absent, the application must request it from the user.

In Kotlin, this is done as illustrated below:

![Figure 6. Checking permission status and requesting a permission if it has not already been granted](../../assets/articles/android-permission-levels/page-19-figure-01.webp)

*Figure 6. Checking permission status and requesting a permission if it has not already been granted.*

In this code, the `checkSelfPermission()` method checks permission status. If the `ACCESS_FINE_LOCATION` permission has not been granted, the user is asked to grant it.

### Requesting a Permission

If a required permission has not previously been granted, or was requested but denied by the user, the `requestPermissions()` method can be used to request the permission from the user. Permissions requiring user confirmation can be requested in this code. In this example, the `ACCESS_FINE_LOCATION` permission is specifically referenced.

![Figure 7. Requesting a permission in Kotlin](../../assets/articles/android-permission-levels/page-20-figure-01.webp)

*Figure 7. Requesting a permission in Kotlin.*

`PERMISSION_REQUEST_CODE` is a unique identifier used to distinguish different permission requests.

### Handling the Permission Request Result

After the user has responded to a permission request by granting or denying it, the `onRequestPermissionsResult()` method is invoked. You must override this method and evaluate the result to determine whether the user granted the permission.

In Kotlin, the following code is typically used to examine the result:

![Figure 8. Handling granted and denied permissions in Android](../../assets/articles/android-permission-levels/page-21-figure-01.webp)

*Figure 8. Handling granted and denied permissions in Android.*

In this code:

- `requestCode`: An arbitrary code assigned by the developer to identify a request for one or more permissions.
- `permissions`: An array containing the requested permissions.
- `grantResults`: An array containing the results of the permission requests, indicating whether each permission was granted. A result of `PackageManager.PERMISSION_GRANTED` means that the user has granted the permission.

## Best Practices for Permission Management

Proper management of Android permissions is extremely important because it directly affects security, user privacy, and the user experience. When permission requests are not made correctly or transparently, users may mistakenly grant permissions that lead to unauthorized access to sensitive data and harm their privacy. Permission requests should also be made only when necessary and in response to an application's actual need for particular resources, avoiding intrusive and unnecessary requests. Ultimately, proper permission management can improve user trust, increase application security, and prevent legal problems relating to privacy.

### Transparent Permission Management for Users

Transparent permission management is one of the fundamental principles of designing secure and trustworthy Android applications. Developers should clearly and precisely inform users why each permission is required and how such access affects their user experience and security. Rather than requesting access to sensitive resources generically and without explanation, an application should ask users to make an informed decision about each permission, and requests should be presented only when they are genuinely necessary. Furthermore, appropriate information and a logical explanation when requesting permissions can build users' trust and help avoid repeated permission denials. Applications should also allow permissions to be revoked or changed at any time so that users maintain full control over the access they have granted.

### Requesting Essential Permissions and Avoiding Excessive Permissions

In cybersecurity, and particularly in the context of red-team operations, correct use of permissions is one of the most important aspects of secure application design. Requesting excessive permissions not only disrupts the user experience but can also create opportunities for attackers to misuse sensitive information. A key principle of secure application design is to use the fewest permissions necessary to carry out a particular task. The original article observes that, in some situations, requesting one dangerous permission may provide access to multiple sensitive resources in the context of a particular operation, instead of making multiple, repeated requests for each resource individually.

For example, the article discusses video recording: rather than making separate requests for camera and microphone access, the original example describes using a dangerous permission such as `android.permission.CAMERA` in a recording flow that involves both camera and microphone access. It notes that microphone use in this situation is implicit and does not imply independent control over the microphone. The intended benefit of this approach is both improved security and a better user experience, because the user sees only one permission request rather than multiple repeated prompts.

Furthermore, additional permissions are often unnecessary when the required operation can be performed through existing system capabilities without interrupting the user. For example, many applications use the `INTERNET` permission to access the internet, which is not presented as a sensitive permission, although many tasks may not actually require it. Another commonly encountered example is the use of `ACCESS_FINE_LOCATION` to obtain precise location. In some application scenarios, the article discusses using publicly available information, such as Wi-Fi network information, to determine an approximate location rather than requesting sensitive permissions. In this way, the intended functionality may sometimes be achieved through normal permissions that do not require user approval, such as access to Wi-Fi or network state. Another more concrete example discussed in the article is `NotificationListenerService`. This form of access allows an application to manage incoming notifications. From a red-team perspective, the author notes that notification content may expose data that might otherwise require `READ_SMS` or similar permissions. This illustrates the importance of accounting for indirect access to sensitive information through notifications.

### Managing Background Permission Requests

Managing background permission requests is an important aspect of Android application design that directly affects user privacy and device security. Applications that need to operate in the background, such as location trackers, messaging applications, and monitoring utilities, must carefully manage which permissions they request and when those requests occur. To manage these requests correctly, particularly when sensitive permissions are involved, the principles of transparency and least privilege must be followed.

### Background Permissions and Their Challenges

Starting with Android 10, the operating system has imposed specific restrictions on background-related permissions. For example, if an application needs background location access, it must request a specific permission named `ACCESS_BACKGROUND_LOCATION`, which is separate from `ACCESS_FINE_LOCATION` or `ACCESS_COARSE_LOCATION`.

### Managing Requests for Background Access

When requesting background permissions, first ensure that such access is explained clearly and transparently to the user. When requesting access to sensitive resources such as background location, tell the user why this access is necessary and how it contributes to an improved user experience. This helps maintain user trust and avoid permission denials.

### Sensitive Background Permissions

Requests for access to sensitive background resources, such as location or background camera use, are made separately from normal permission requests. This means that if an application needs to use location in the background, the user must be informed that this access will take place only when necessary. Additionally, the user must be asked to approve this access separately.

For example, if an application requires background location tracking, it should follow two stages:

- Request `ACCESS_FINE_LOCATION` to obtain precise location while the application is being used.
- Request `ACCESS_BACKGROUND_LOCATION` to access location in the background.

![Figure 9. Requesting ACCESS_BACKGROUND_LOCATION](../../assets/articles/android-permission-levels/page-25-figure-01.webp)

*Figure 9. Requesting ACCESS_BACKGROUND_LOCATION.*

### Impact of Improper Background Request Management

Requesting permissions incorrectly or excessively can have the following consequences:

- **Disruption of the user experience:** Repeated permission requests, especially those involving background access, can annoy users and cause them to deny requests.
- **Reduced user trust:** If users feel that an application asks them for excessive access to resources, their trust in that application decreases.

## Best Practices for Background Permission Management

How active background permissions are managed, and how and on what basis they are requested from users, are important considerations. Handling them appropriately can increase users' trust in the application, improve its functionality, and consequently enhance its continued usability and stability. The major topics in this area are examined below.

### Request Permissions Only When Necessary

Request a permission only when an application actively needs the corresponding resource or data. For example, if an application requires location access only while it is being used, there is no need to request background location permission.

### Accurately Identify Permission Requirements

Explaining why a permission is being requested is one of the most important considerations. If, for any reason, a user is not convinced that the application should have the required permission and access, the application's workflow may be disrupted. Therefore, before making the request, use professional and convincing language to explain the need to the user and prepare them to make an informed decision about granting it.

### Efficient Resource Management

Permission requests should be made effectively and efficiently to avoid unnecessary background requests.

For example, tracking applications should stop accessing location when they are no longer using it. In resource optimization, services can be used to improve an application's functionality.

## Tools and Libraries for Permission Management

In Android application development, correct permission management not only helps preserve users' security and privacy but also provides a better user experience. Various tools and libraries are available to simplify the permission request and management process for developers. These libraries are particularly useful for runtime permission requests and for managing access at different points during application execution.

### Android Permission Request Libraries

This section introduces and examines two well-known and popular libraries: EasyPermissions and PermissionX. In addition to simplifying code, these libraries enable developers to manage permissions more effectively and securely. By describing each library's workflow in detail and providing code snippets, the following sections examine how they can be used in real projects.

### EasyPermissions

EasyPermissions is a popular library for simplifying permission management in Android applications. It helps developers implement runtime permission requests easily and improve the user experience. Using this library reduces the coding complexity associated with permission management and makes the permission request process effective and transparent for users. Its main features include the following:

- **Runtime permission support:** Runtime permission requests can be managed easily.
- **Support for multiple requests:** Several permissions can be requested simultaneously without complex code.
- **Appropriate handling of request results:** Permission responses can be managed through simple, uncomplicated methods.
- **A simple and transparent interface:** Straightforward methods can be used to request permissions and check their status.

### Adding EasyPermissions to Project Dependencies

To use this library, as with other libraries, add it to the project dependencies in the build.gradle file.

![Adding EasyPermissions to project dependencies](../../assets/articles/android-permission-levels/page-28-figure-01.webp)

*Figure 10. Adding EasyPermissions to project dependencies.*

After adding the library, it can be used to request permissions.

### Requesting Permissions with EasyPermissions

To request permissions, use the `EasyPermissions.requestPermissions` method. For example, to request location access from the user, the following code can be executed:

![Figure 11. Creating a button to request location access](../../assets/articles/android-permission-levels/page-28-figure-02.webp)

*Figure 11. Creating a button to request location access.*

This function requires at least four arguments:

- **Host:** An Activity or Fragment from which the permission request is issued.
- **Rationale:** If the user does not grant the permission the first time it is requested, a message containing the text specified in the rationale is displayed to the user on subsequent requests.
- **Request Code:** An arbitrary code identifying the intended permission request.
- **Perms:** The permissions to be requested from the user.

### Handling the Permission Request Result

After requesting a permission, its result must be checked. To do so, override the `onPermissionsGranted` and `onPermissionsDenied` methods in the Activity or Fragment. These methods are called when the user grants or denies the request.

![Figure 12. Handling permission request approval or denial](../../assets/articles/android-permission-levels/page-29-figure-01.webp)

*Figure 12. Handling permission request approval or denial.*

### PermissionX

PermissionX is another Android permission management library that substantially simplifies the process of requesting and managing runtime permissions. This library is designed particularly for handling multiple permission requests at once and helps developers manage access to sensitive device resources through a simple API. Its main features include the following:

- **Multiple permission request management:** Several permissions can be requested simultaneously through a single, straightforward request.
- **Runtime permission support:** Like EasyPermissions, this library provides effective runtime permission requests.
- **Simple user-facing interface:** Permissions can be managed without substantial complexity or lengthy code.
- **Support for more detailed requests:** For example, background permission requests, including requests for background location access.

### Adding PermissionX to Project Dependencies

To use this library, as with other libraries, add it to the project dependencies in the build.gradle file.

![Adding PermissionX to project dependencies](../../assets/articles/android-permission-levels/page-30-figure-01.webp)

*Figure 12. Adding PermissionX to project dependencies (figure number as used in the original document).*

The library can now be used in the project.

### Requesting Permissions with PermissionX

To request permissions, use the `PermissionX.request` method, as described in the original article. For example, to obtain user permission to read contacts, access the camera, and make calls, the following approach can be used:

![Figure 13. Requesting multiple permissions simultaneously using PermissionX](../../assets/articles/android-permission-levels/page-30-figure-02.webp)

*Figure 13. Requesting multiple permissions simultaneously using PermissionX.*

In the code above, we first initialize the `PermissionX` class. Note that PermissionX requires a `FragmentActivity` rather than an ordinary `Activity`. We then list the permissions that we intend to request from the user in the `permissions` function, use the `request` function to request them from the user, and subsequently check which permissions the user granted or denied.

## The Future of Android Permissions

With advances in technology and growing concerns about users' security and privacy, the management of permissions within the Android operating system continues to evolve. In recent years, Google has paid particular attention to improving Android permission management to protect both devices and user data while also improving the user experience. From introducing new runtime permission request systems to imposing greater restrictions on access to sensitive data, each Android version has introduced changes in this area. This section examines recent developments in Android permission management and analyzes changes anticipated in future versions of the operating system. It also discusses the influence of new privacy rules on future permission development and implementation, along with the challenges and opportunities facing developers.

### Recent Advances in Permission Management

In recent years, Google has made considerable efforts to improve Android's permission management in ways that enhance device security and user privacy while also making the user experience simpler and more transparent. These advancements are particularly noticeable in permission requests, restrictions on access to sensitive data, and greater user control over device resources. Some of the most important advancements in this area are discussed below.

### Runtime Permissions

One of the greatest advances in permission management was the introduction of runtime permissions in Android 6.0 (Marshmallow). Previously, permissions were requested statically when an application was installed. With the introduction of runtime permissions, however, applications can now access sensitive resources only when the user grants the appropriate permission. This feature allows users to exercise greater control over application access and prevent unnecessary access.

### Restrictions on Background Location Access

One of the notable changes in permission management is the introduction of stricter restrictions on background location access. Starting with Android 10, location access is restricted to situations in which an application is actively being used unless background location access is separately authorized. This change means that applications obtain permission from the user when they need to use location and helps prevent unnecessary access. Furthermore, to access location in the background, applications must receive specific authorization from the user, increasing the transparency of the permission request process.

### More Precise and Transparent Management of Background Permission Requests

Over time, Android has sought to manage background permissions more precisely and transparently. Android 10 first introduced specific permissions such as `ACCESS_BACKGROUND_LOCATION`, required specifically for background location access. Google has also stated that applications cannot access sensitive device resources such as background location without the user's knowledge and authorization. This feature enables users to manage their personal information more precisely.

### More Sensitive and Transparent Permissions

With increasing concerns about users' privacy, Google has placed considerable emphasis on transparency in permission requests. Applications must now explain precisely why a particular permission is needed. This feature helps users better understand the reasons for permission requests and approve only those permissions that are genuinely necessary. This advancement is particularly important for sensitive permissions such as access to the camera, microphone, and location.

### Specific Permissions for Access to Sensitive Data

Android 11 and later versions have introduced more specific permissions, particularly for accessing sensitive data such as messages, calls, and media. These changes ensure that applications obtain user authorization when they need access to such data and impose more restrictions than before on applications' access to these sensitive resources. For example, accessing call and message data requires specific permissions, helping reduce the likelihood of misuse of such data.

### Access to Media Data

Android 10 and 11 enable users to control access to media data, such as photos and videos, separately. As a result, applications can access particular media data rather than all files stored on the device. This change allows users to protect their personal information and grant access only to applications that genuinely require the data.

### Least-Privilege Permissions and Essential Requests

Google has attempted to limit excessive and unnecessary permissions that may be commonly requested by many applications. This approach, referred to as least-privilege permission management, recommends that developers request only permissions that are genuinely necessary for application functionality. It helps provide users with a considerably less intrusive and more secure application experience.

### Improved Access Management for System Settings

In recent Android versions, applications' access to system settings has become more restricted. In particular, starting with Android 11, applications require specific authorization to access system settings such as battery or notification settings. These restrictions help prevent abuse of elevated access and preserve device security.
