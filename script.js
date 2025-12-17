$(document).ready(function() {

    // $('#tableLengkap').DataTable(
    //     {
    //         'scrollX': true,
    //     }
    // );
    // $('#tableNormatif').DataTable(
    //     {
    //         'scrollX': true
    //     }
    // );

    $('#addRow').on('click', function() {

        var optionsLamaBekerja = `<option value="">Pilih Lama Bekerja</option>
                                <option value="0">< 1 Tahun</option>
                                <option value="1">> 1 Tahun</option>`;

        var row = `<tr>
            <td class="col-4"><input type="text" name="id_pekerja[]" class="form-control id_pekerja" required></td>
            <td class="col-4"><input type="text" name="nama[]" class="form-control nama" required></td>
            <td class="col-4"><select name="lama_bekerja[]" class="form-control lama_bekerja" required>${optionsLamaBekerja}</select></td>
            <td class="col-4"><input type="text" name="gaji_pokok[]" value=0 class="form-control gaji_pokok"></td>
            <td class="col-4"><input type="text" name="tunjangan_uang_makan[]" value=0 class="form-control tunjangan_uang_makan"></td>
            <td class="col-4"><input type="text" name="jumlah_hari_lembur[]" value=0 class="form-control jumlah_hari_lembur"></td>
            <td class="col-4"><input type="text" name="uang_lembur[]" value=0 class="form-control uang_lembur"></td>
            <td class="col-4"><input type="text" name="total_uang_lembur_normatif[]" value=0 class="form-control total_uang_lembur_normatif"></td>
            <td class="col-4"><input type="text" name="potongan_bpjs_tk[]" value=0 class="form-control potongan_bpjs_tk"></td>
            <td class="col-4"><input type="text" name="potongan_bpjs_kesehatan[]" value=0 class="form-control potongan_bpjs_kesehatan"></td>
            <td class="col-4"><input type="text" name="potongan_seragam[]" value=0 class="form-control potongan_seragam"></td>
            <td class="col-4"><input type="text" name="subtotal[]" value=0 class="form-control subtotal"></td>
            <td class="col-4"><button type="button" class="btn btn-danger delete-row">Delete</button></td>
        </tr>`;

        $('#tableLengkap tbody').append(row);

    });

    $('#tableLengkap').on('click', '.delete-row', function() {
        $(this).closest('tr').remove();
    });

    function updateLamaBekerja(row) {
        var lamaBekerja = row.find('.lama_bekerja').val();
        if (lamaBekerja == "0") {
            parseFloat(row.find('.gaji_pokok').val(4300000));
            parseFloat(row.find('.tunjangan_uang_makan').val(100000));
            parseFloat(row.find('.potongan_bpjs_tk').val(182320));
            parseFloat(row.find('.potongan_bpjs_kesehatan').val(198470.12));
            parseFloat(row.find('.potongan_seragam').val(100000));
        } else if (lamaBekerja == "1") {
            parseFloat(row.find('.gaji_pokok').val(4961753));
            parseFloat(row.find('.tunjangan_uang_makan').val(200000));
            parseFloat(row.find('.potongan_bpjs_tk').val(309613.39));
            parseFloat(row.find('.potongan_bpjs_kesehatan').val(198470.12));
            parseFloat(row.find('.potongan_seragam').val(110000));
        } else {
            row.find('.gaji_pokok').val('error');
            row.find('.tunjangan_uang_makan').val('error');
            row.find('.potongan_bpjs_tk').val('error');
            row.find('.potongan_bpjs_kesehatan').val('error');
            row.find('.potongan_seragam').val('error');
        }
    }

    $(document).on('change', '.lama_bekerja', function() {
        var row = $(this).closest('tr');
        updateLamaBekerja(row);
    });

    $(document).on('change', '.jumlah_hari_lembur', function() {
        var row = $(this).closest('tr');
        parseFloat(row.find('.uang_lembur').val(350000 * (parseFloat($(this).val()) || 0))) || 0;
    });

    function updateSubtotal(row) {
        var gaji_pokok = parseFloat(row.find('.gaji_pokok').val()) || 0;
        var tunjangan_uang_makan = parseFloat(row.find('.tunjangan_uang_makan').val()) || 0;
        var uang_lembur = parseFloat(row.find('.uang_lembur').val()) || 0;
        var total_uang_lembur_normatif = parseFloat(row.find('.total_uang_lembur_normatif').val()) || 0;
        var potongan_bpjs_tk = parseFloat(row.find('.potongan_bpjs_tk').val()) || 0;
        var potongan_bpjs_kesehatan = parseFloat(row.find('.potongan_bpjs_kesehatan').val()) || 0;
        var potongan_seragam = parseFloat(row.find('.potongan_seragam').val()) || 0;
        var subtotal = gaji_pokok + tunjangan_uang_makan + uang_lembur + total_uang_lembur_normatif - potongan_bpjs_tk - potongan_bpjs_kesehatan - potongan_seragam;
        row.find('.subtotal').val(subtotal.toFixed(2));
    }

    $('#hitung').on('click', function() {
        $('#tableLengkap tbody tr').each(function() {
            updateSubtotal($(this));
        });
    });

    $('#addRowNormatif').on('click', function() {
        var row = `<tr>
            <td class="col-2"><input type="text" name="id_pekerja_normatif[]" class="form-control id_pekerja_normatif" required></td>
            <td class="col-2"><input type="text" name="nama_normatif[]" class="form-control nama_normatif" required></td>
            <td class="col-1"><input type="text" name="hari_ke[]" value=0 class="form-control hari_ke"></td>
            <td class="col-2"><input type="text" name="jumlah_jam[]" value=0 class="form-control jumlah_jam"></td>
            <td class="col-2"><input type="text" name="uang_lembur_normatif_perhari[]" value=0 class="form-control uang_lembur_normatif_perhari"></td>
            <td class="col-2"><button type="button" class="btn btn-danger delete-row">Delete</button></td>
        </tr>`;

        $('#tableNormatif tbody').append(row);

    });

    $('#tableNormatif').on('click', '.delete-row', function() {
        $(this).closest('tr').remove();
    });

    function updateLemburNormatif(row) {
        var jumlah_jam = row.find('.jumlah_jam').val();
        if (jumlah_jam <= 2) {
            parseFloat(row.find('.uang_lembur_normatif_perhari').val(jumlah_jam * 5000));
        } else if (jumlah_jam > 2 && jumlah_jam <= 5) {
            parseFloat(row.find('.uang_lembur_normatif_perhari').val((2 * 5000) + ((jumlah_jam - 2) * 7500)));
        } else if (jumlah_jam > 5) {
            parseFloat(row.find('.uang_lembur_normatif_perhari').val((2 * 5000) + (3 * 7500) + ((jumlah_jam - 5) * 15000)));
        } else {
            parseFloat(row.find('.uang_lembur_normatif_perhari').val('error'));
        }
    }

    $('#hitungNormatif').on('click', function() {
        $('#tableNormatif tbody tr').each(function() {
            updateLemburNormatif($(this));
        });
    });

    $('#hitungTotalNormatif').on('click', function() {

        var totalPerPekerja = {}; 

        $('#tableNormatif tbody tr').each(function () {

            var tr = $(this);
            var id = tr.find('.id_pekerja_normatif').val();
            var nilai = parseFloat(tr.find('.uang_lembur_normatif_perhari').val()) || 0;

            if (!totalPerPekerja[id]) {
                totalPerPekerja[id] = 0;
            }

            totalPerPekerja[id] += nilai;
        });

        $('#tableLengkap tbody tr').each(function () {

            var row = $(this);
            var idPekerja = row.find('.id_pekerja').val();

            var total = totalPerPekerja[idPekerja] || 0;

            row.find('.total_uang_lembur_normatif').val(total);
        });
    });

    $('#hitungTotalGaji').on('click', function() {
        var totalGajiKeseluruhan = 0;

        $('#tableLengkap tbody tr').each(function() {
            var row = $(this);
            var subtotal = parseFloat(row.find('.subtotal').val()) || 0;
            totalGajiKeseluruhan += subtotal;
        });

        $('#total_gaji_keseluruhan').val(totalGajiKeseluruhan.toFixed(2));
    });

});
