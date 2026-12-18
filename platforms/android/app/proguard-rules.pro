# Barnamala Sikai has no reflection, JavaScript interfaces or serialisation
# in native code: the learning app runs entirely inside the WebView. Default
# R8 rules are therefore sufficient; keep line numbers for crash reports.
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile
