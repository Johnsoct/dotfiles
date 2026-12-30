return {
    {
        "fatih/vim-go",
        build = ":GoUpdateBinaries",
        config = function()
            -- require("vim-go").setup()

            vim.g.go_def_mode = "gopls"
            vim.g.go_fmt_autosave = 0 -- Let conform handle formatting to maintain folds on write
            vim.g.go_fmt_command = "goimports"
            vim.g.go_imports_autosave = 0 -- Let conform handle formatting to maintain folds on write
            vim.g.go_info_mode = "gopls"
        end,
    },
}
