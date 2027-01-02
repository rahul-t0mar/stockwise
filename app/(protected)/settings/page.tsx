import { AddNewItem } from "@/components/common/AddNew";
import React from "react";
import WorkspaceSetting from "./WorkspaceSetting";
import NotificationSetting from "./NotificationSetting";

const Settings = () => {
  return <section className="h-full w-full px-5 py-3 scroll-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-primary text-2xl font-semibold px-5">Settings</h1>
            <p className="px-5 text-primary/70 text-sm">
              Tune your workspace and preferences.
            </p>
          </div>
          <AddNewItem />
        </div>

        <div className="lg:ml-5 mt-5 flex flex-col gap-5">
          <WorkspaceSetting />
          <NotificationSetting />
        </div>
        </section>
};

export default Settings;
