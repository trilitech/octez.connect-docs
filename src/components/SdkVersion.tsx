import React from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

// The octez.connect SDK version the docs are built against (see customFields in docusaurus.config.js)
const SdkVersion = () => {
  const { siteConfig } = useDocusaurusContext();

  return (
    <code>
      {(siteConfig.customFields as any)?.octezConnectSdkVersion ?? "unknown"}
    </code>
  );
};

export default SdkVersion;
