# Event and effect blocks

Allow every authored effect and condition under every registered event in the block editor and import validation. Do not add event/effect allowlists or move a block to a different event to make it valid. At execution, check whether the effect has the data it needs, such as pending damage or a resolved hit, and skip that execution if the data is absent.
