'use client';

import React, { useEffect, useRef } from 'react';
import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';

// Custom Blocks Definition
const defineBlocks = () => {
    Blockly.Blocks['move_forward'] = {
        init: function () {
            this.appendDummyInput().appendField("Gerak Maju 🏃");
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(160);
            this.setTooltip("Gerakkan karakter maju satu langkah");
        }
    };

    Blockly.Blocks['turn_left'] = {
        init: function () {
            this.appendDummyInput().appendField("Belok Kiri ↩️");
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(160);
        }
    };

    Blockly.Blocks['turn_right'] = {
        init: function () {
            this.appendDummyInput().appendField("Belok Kanan ↪️");
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(160);
        }
    };

    // Generators
    (javascriptGenerator as any).forBlock['move_forward'] = function () {
        return 'moveForward();\n';
    };
    (javascriptGenerator as any).forBlock['turn_left'] = function () {
        return 'turnLeft();\n';
    };
    (javascriptGenerator as any).forBlock['turn_right'] = function () {
        return 'turnRight();\n';
    };
};

export default function BlocklyEditor({ onRun }: { onRun: (code: string) => void }) {
    const blocklyDiv = useRef<HTMLDivElement>(null);
    const workspace = useRef<Blockly.WorkspaceSvg | null>(null);

    useEffect(() => {
        if (!blocklyDiv.current) return;

        defineBlocks();

        workspace.current = Blockly.inject(blocklyDiv.current, {
            toolbox: {
                kind: 'categoryToolbox',
                contents: [
                    {
                        kind: 'category',
                        name: 'Gerakan',
                        colour: '160',
                        contents: [
                            { kind: 'block', type: 'move_forward' },
                            { kind: 'block', type: 'turn_left' },
                            { kind: 'block', type: 'turn_right' },
                        ]
                    },
                    {
                        kind: 'category',
                        name: 'Kontrol',
                        colour: '210',
                        contents: [
                            {
                                kind: 'block', type: 'controls_repeat_ext',
                                inputs: {
                                    TIMES: { shadow: { type: 'math_number', fields: { NUM: 3 } } }
                                }
                            },
                        ]
                    },
                    {
                        kind: 'category',
                        name: 'Logika',
                        colour: '210',
                        contents: [
                            { kind: 'block', type: 'controls_if' },
                            { kind: 'block', type: 'logic_compare' },
                            { kind: 'block', type: 'logic_operation' },
                            { kind: 'block', type: 'logic_boolean' },
                        ]
                    },
                    {
                        kind: 'category',
                        name: 'Matematika',
                        colour: '230',
                        contents: [
                            { kind: 'block', type: 'math_number' },
                            { kind: 'block', type: 'math_arithmetic' },
                        ]
                    }
                ]
            },
            grid: { spacing: 20, length: 3, colour: '#ccc', snap: true },
            trashcan: true
        });

        return () => {
            if (workspace.current) {
                workspace.current.dispose();
            }
        };
    }, []);

    const runCode = () => {
        if (workspace.current) {
            const code = javascriptGenerator.workspaceToCode(workspace.current);
            onRun(code);
        }
    };

    return (
        <div style={{ position: 'relative', height: '100%', width: '100%' }}>
            <div ref={blocklyDiv} style={{ height: '100%', width: '100%' }} />
            <button
                onClick={runCode}
                className="btn btn-secondary"
                style={{ position: 'absolute', bottom: '20px', right: '20px', zIndex: 100 }}
            >
                Jalankan Kode ▶️
            </button>
        </div>
    );
}
