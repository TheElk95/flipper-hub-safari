import SwiftUI

struct ContentView: View {
    var body: some View {
        NavigationStack {
            VStack(alignment: .leading, spacing: 18) {
                Label("Flipper Hub", systemImage: "wave.3.right")
                    .font(.largeTitle.bold())
                Text("Your Flipper Zero companion")
                    .foregroundStyle(.secondary)
                Label {
                    VStack(alignment: .leading, spacing: 4) {
                        Text("Flipper not connected").font(.headline)
                        Text("Use a USB-C data cable. Charge-only cables won't work.")
                            .font(.subheadline).foregroundStyle(.secondary)
                    }
                } icon: {
                    Image(systemName: "cable.connector").font(.title2)
                }
                .padding().frame(maxWidth: .infinity, alignment: .leading)
                .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 16))
                Text("Safari extension").font(.title2.bold())
                Text("Enable Flipper Hub in Settings → Apps → Safari → Extensions. It is scoped to momentum-fw.dev.")
                    .foregroundStyle(.secondary)
                Link(destination: URL(string: "https://momentum-fw.dev/")!) {
                    Label("Open Momentum Firmware", systemImage: "arrow.up.right.square")
                        .frame(maxWidth: .infinity)
                }.buttonStyle(.borderedProminent)
                Text("USB serial support is not implemented. This is a test scaffold, not a working updater bridge.")
                    .font(.footnote).foregroundStyle(.secondary)
                Spacer()
            }.padding().navigationTitle("Home")
        }
    }
}
