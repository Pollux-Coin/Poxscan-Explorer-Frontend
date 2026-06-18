/* eslint-disable react/prop-types */

import CodeMirror from "@uiw/react-codemirror";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";
import { EditorView } from "@codemirror/view";

const CodeEditor = ({ codeData }) => {
  // Handle the case where no code data is provided
  if (!codeData) {
    return (
      <p className="text-center font-medium text-xl text-white">
        No Data Found!
      </p>
    );
  }

  // Render the CodeMirror editor with the provided code data
  return (
    <div className="p-4 bg-gray-800 rounded-md">
      <CodeMirror
        value={codeData}
        height="400px"
        theme={vscodeDark}
        editable={false}
        extensions={[
          EditorView.lineWrapping, // Enable line wrapping for better readability
        ]}
        className="rounded-md"
      />
    </div>
  );
};

export default CodeEditor;
