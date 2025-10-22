import { Account, SigningSchemeInput } from "@aptos-labs/ts-sdk";
import * as bip39 from "bip39";

const defaultHdPath = "m/44'/637'/0'/0'/0'";

const generateMnemonic = () => bip39.generateMnemonic()

const getAptosAccountFromMnemonic = (mnemonic: string, hdPath = defaultHdPath) => {
    const account = Account.fromDerivationPath({
        path: defaultHdPath,
        mnemonic: mnemonic,
    })

    return {
        mnemonic: mnemonic,
        signingKey: account.privateKey.toHexString(),
        publicKey: account.publicKey.toString(),
        address: account.accountAddress.toString(),
        hdPath: hdPath,
    }
}


const main = () => {
    const mnemonic = generateMnemonic()
    const account = getAptosAccountFromMnemonic(mnemonic, defaultHdPath)

    console.log({account})

}

main()